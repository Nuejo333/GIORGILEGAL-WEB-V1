import React, { useState, useEffect } from 'react';
import { Wand2, Loader2, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, Type } from "@google/genai";

interface MagicImporterProps {
    activeTab: 'books' | 'podcasts' | 'blog';
    initialUrl?: string;
    onConfirm: (data: any) => void;
    setFormStatus: (status: any) => void;
}

const MagicImporter: React.FC<MagicImporterProps> = ({ activeTab, initialUrl, onConfirm, setFormStatus }) => {
    const [magicLink, setMagicLink] = useState(initialUrl || '');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisError, setAnalysisError] = useState('');
    const [previewData, setPreviewData] = useState<any>(null);

    // Trigger fetch if initialUrl is provided
    useEffect(() => {
        if (initialUrl) {
            setMagicLink(initialUrl);
            handleMagicFetch(initialUrl);
        }
    }, [initialUrl]);

    const handleMagicFetch = async (urlOverride?: string) => {
        const targetUrl = urlOverride || magicLink;
        if (!targetUrl.trim()) return;

        setIsAnalyzing(true);
        setAnalysisError('');
        setPreviewData(null);

        try {
            const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
            if (!apiKey) throw new Error("Missing API Key");

            const ai = new GoogleGenAI({ apiKey });

            let contextHint = "General content";
            if (activeTab === 'books') contextHint = "Book. Subtitle = Author.";
            if (activeTab === 'podcasts') contextHint = "Podcast. Subtitle = Episode Title. Extra = Duration.";
            if (activeTab === 'blog') contextHint = "Blog Article. Subtitle = Date. Extra = Category.";

            const prompt = `
        Search the web for metadata about this link: "${targetUrl}".
        Context: ${contextHint}
        
        Task: Find the title, subtitle (author/episode/date), extra info, description, and a cover image URL.
      `;

            const response = await ai.models.generateContent({
                model: 'gemini-2.0-flash-exp', // Updated model
                contents: prompt,
                config: {
                    tools: [{ googleSearch: {} }],
                    responseMimeType: 'application/json',
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            title: { type: Type.STRING },
                            subtitle: { type: Type.STRING },
                            extra: { type: Type.STRING },
                            description: { type: Type.STRING },
                            imageUrl: { type: Type.STRING }
                        }
                    }
                }
            });

            if (!response || !response.text) {
                throw new Error("The AI returned an empty response. Please try again.");
            }

            let result;
            try {
                result = JSON.parse(response.text);
            } catch (e) {
                console.error("JSON Parse Error:", e, response.text);
                throw new Error("Could not parse AI response.");
            }

            const finalImageUrl = result.imageUrl && result.imageUrl.startsWith('http')
                ? result.imageUrl
                : '';

            setPreviewData({
                ...result,
                imageUrl: finalImageUrl,
                link: targetUrl
            });

        } catch (err: any) {
            console.error("Magic Fetch Error:", err);
            let errorMessage = 'AI could not parse data. Please use Manual Entry.';

            if (err.message && (err.message.includes('500') || err.message.includes('Internal'))) {
                errorMessage = 'Server busy. Please try again in a few seconds.';
            } else if (err.message) {
                errorMessage = err.message;
            }

            setAnalysisError(errorMessage);
        } finally {
            setIsAnalyzing(false);
        }
    };

    const handleConfirmAdd = () => {
        if (!previewData) return;

        // Adapt preview data to the format expected by the lists
        let finalData: any = {
            title: previewData.title,
            link: previewData.link,
            imageUrl: previewData.imageUrl
        };

        if (activeTab === 'books') {
            finalData.author = previewData.subtitle;
            finalData.desc = previewData.description;
        } else if (activeTab === 'podcasts') {
            finalData.episode = previewData.subtitle;
            finalData.duration = previewData.extra || 'Unknown';
        } else if (activeTab === 'blog') {
            finalData.date = previewData.subtitle;
            finalData.category = previewData.extra || 'General';
            finalData.excerpt = previewData.description;
        }

        onConfirm(finalData);
        setPreviewData(null);
        setMagicLink('');
    };

    return (
        <div className="relative z-10 animate-fade-in">
            <h3 className="font-serif text-2xl mb-2 flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-indigo-500" />
                Magic Import
            </h3>
            <p className="font-sans text-xs text-neutral-500 mb-6 uppercase tracking-wider">
                Paste a link or title. AI will search the web for details.
            </p>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-grow relative">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input
                        placeholder={`Paste ${activeTab === 'books' ? 'Amazon link' : activeTab === 'podcasts' ? 'Spotify link' : 'Article link'}...`}
                        value={magicLink}
                        onChange={e => setMagicLink(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 border border-neutral-200 focus:border-indigo-500 focus:outline-none transition-colors font-serif text-lg bg-white text-ink"
                        onKeyDown={(e) => e.key === 'Enter' && handleMagicFetch()}
                    />
                </div>
                <button
                    onClick={() => handleMagicFetch()}
                    disabled={isAnalyzing || !magicLink}
                    className="bg-black text-white px-8 py-4 font-sans text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 hover:bg-neutral-800 transition-all min-w-[160px]"
                >
                    {isAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analyze'}
                </button>
            </div>

            {isAnalyzing && (
                <div className="mt-8 text-center">
                    <p className="font-serif italic text-neutral-400 animate-pulse">Searching the web for metadata...</p>
                </div>
            )}

            {analysisError && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 text-red-500 flex items-center gap-2 font-sans text-xs">
                    <AlertCircle className="w-4 h-4" /> {analysisError}
                </motion.div>
            )}

            {/* PREVIEW & CONFIRMATION */}
            <AnimatePresence>
                {previewData && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-12 overflow-hidden"
                    >
                        <div className="border border-indigo-100 bg-white p-6 md:p-8 flex flex-col md:flex-row gap-8 shadow-sm">
                            {/* Preview Image */}
                            <div className="w-full md:w-48 aspect-[2/3] md:aspect-square bg-neutral-100 flex-shrink-0 relative overflow-hidden flex items-center justify-center">
                                {previewData.imageUrl ? (
                                    <img src={previewData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="font-serif text-4xl italic text-neutral-300">{previewData.title.charAt(0)}</span>
                                )}
                                {previewData.imageUrl && (
                                    <div className="absolute bottom-0 left-0 bg-black/50 text-white text-[10px] p-1 w-full text-center">Fetched Image</div>
                                )}
                            </div>

                            {/* Preview Details */}
                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <span className="font-sans text-[10px] uppercase tracking-widest text-indigo-500 font-bold mb-1 block">Preview</span>
                                        <h2 className="font-serif text-3xl">{previewData.title}</h2>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 mb-6">
                                    <div>
                                        <label className="font-sans text-[10px] uppercase text-neutral-400 block mb-1">
                                            {activeTab === 'books' ? 'Author' : activeTab === 'podcasts' ? 'Episode' : 'Date'}
                                        </label>
                                        <p className="font-serif text-lg">{previewData.subtitle}</p>
                                    </div>
                                    {previewData.extra && (
                                        <div>
                                            <label className="font-sans text-[10px] uppercase text-neutral-400 block mb-1">
                                                {activeTab === 'podcasts' ? 'Duration' : 'Category'}
                                            </label>
                                            <p className="font-sans text-sm">{previewData.extra}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="mb-6">
                                    <label className="font-sans text-[10px] uppercase text-neutral-400 block mb-1">Description</label>
                                    <p className="font-serif text-neutral-600 italic">"{previewData.description}"</p>
                                </div>

                                <div className="flex gap-4">
                                    <button
                                        onClick={handleConfirmAdd}
                                        className="bg-indigo-600 text-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest hover:bg-indigo-700 transition-colors"
                                    >
                                        Confirm & Add
                                    </button>
                                    <button
                                        onClick={() => setPreviewData(null)}
                                        className="px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-black transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MagicImporter;
