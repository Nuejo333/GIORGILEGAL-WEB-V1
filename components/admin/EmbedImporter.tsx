import React, { useState } from 'react';
import { Code, Wand2 } from 'lucide-react';

interface EmbedImporterProps {
    onUrlFound: (url: string) => void;
    setFormStatus: (status: any) => void;
}

const EmbedImporter: React.FC<EmbedImporterProps> = ({ onUrlFound, setFormStatus }) => {
    const [embedCode, setEmbedCode] = useState('');

    const handleEmbedParse = () => {
        // Looks for src="..." or src='...'
        const srcMatch = embedCode.match(/src=["']([^"']+)["']/);

        if (srcMatch && srcMatch[1]) {
            onUrlFound(srcMatch[1]);
        } else {
            setFormStatus({ type: 'error', message: 'Could not find a valid "src" URL in the provided code.' });
        }
    };

    return (
        <div className="relative z-10 animate-fade-in">
            <h3 className="font-serif text-2xl mb-2 flex items-center gap-2">
                <Code className="w-5 h-5 text-indigo-500" />
                Embed Code Import
            </h3>
            <p className="font-sans text-xs text-neutral-500 mb-6 uppercase tracking-wider">
                Paste your &lt;iframe&gt; code. We'll extract the link and fetch the metadata (Title, Image, etc.) automatically.
            </p>

            <textarea
                className="w-full p-4 border border-neutral-200 font-mono text-sm focus:border-indigo-500 focus:outline-none bg-white h-48 resize-none mb-6 text-ink"
                placeholder="<iframe src='...' ...></iframe>"
                value={embedCode}
                onChange={(e) => setEmbedCode(e.target.value)}
            />

            <div className="flex justify-end">
                <button
                    onClick={handleEmbedParse}
                    disabled={!embedCode}
                    className="bg-black text-white px-8 py-3 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-neutral-800 transition-colors disabled:opacity-50"
                >
                    <Wand2 className="w-4 h-4" /> Extract & Analyze
                </button>
            </div>
        </div>
    );
};

export default EmbedImporter;
