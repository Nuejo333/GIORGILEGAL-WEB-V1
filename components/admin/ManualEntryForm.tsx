import React, { useState } from 'react';
import { PenTool, Plus } from 'lucide-react';

interface ManualEntryFormProps {
    activeTab: 'books' | 'podcasts' | 'blog';
    onSubmit: (data: any) => void;
    setFormStatus: (status: any) => void;
}

const ManualEntryForm: React.FC<ManualEntryFormProps> = ({ activeTab, onSubmit, setFormStatus }) => {
    const [manualForm, setManualForm] = useState({
        title: '',
        subtitle: '', // Author, Episode, Date
        extra: '', // Duration, Category
        description: '',
        link: '',
        imageUrl: ''
    });

    const handleManualChange = (field: string, value: string) => {
        setManualForm(prev => ({ ...prev, [field]: value }));
        setFormStatus(null);
    };

    const handleManualSubmit = () => {
        // Dynamic Labels for Error Messages
        const titleLabel = activeTab === 'podcasts' ? 'Show Name' : 'Title';
        const subtitleLabel = activeTab === 'books' ? 'Author' : activeTab === 'podcasts' ? 'Episode Title' : 'Date';

        if (!manualForm.title.trim()) {
            setFormStatus({ type: 'error', message: `${titleLabel} is required.` });
            return;
        }
        if (!manualForm.subtitle.trim()) {
            setFormStatus({ type: 'error', message: `${subtitleLabel} is required.` });
            return;
        }

        onSubmit(manualForm);

        // Reset form
        setManualForm({
            title: '',
            subtitle: '',
            extra: '',
            description: '',
            link: '',
            imageUrl: ''
        });
    };

    return (
        <div className="relative z-10 animate-fade-in">
            <h3 className="font-serif text-2xl mb-6 flex items-center gap-2">
                <PenTool className="w-5 h-5 text-indigo-500" />
                Manual Entry
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Title */}
                <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 mb-1 block">
                        {activeTab === 'podcasts' ? 'Show Name' : 'Title'} *
                    </label>
                    <input
                        className="w-full p-3 border border-neutral-200 font-serif focus:border-black focus:outline-none bg-white text-ink"
                        placeholder={activeTab === 'books' ? 'e.g. The Great Gatsby' : activeTab === 'podcasts' ? 'e.g. The Daily Stoic' : 'e.g. Article Title'}
                        value={manualForm.title}
                        onChange={(e) => handleManualChange('title', e.target.value)}
                    />
                </div>

                {/* Subtitle */}
                <div>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 mb-1 block">
                        {activeTab === 'books' ? 'Author' : activeTab === 'podcasts' ? 'Episode Title' : 'Date'} *
                    </label>
                    <input
                        className="w-full p-3 border border-neutral-200 font-serif focus:border-black focus:outline-none bg-white text-ink"
                        placeholder={activeTab === 'books' ? 'F. Scott Fitzgerald' : activeTab === 'podcasts' ? 'Ep 1: Intro' : 'Oct 12, 2024'}
                        value={manualForm.subtitle}
                        onChange={(e) => handleManualChange('subtitle', e.target.value)}
                    />
                </div>

                {/* Extra */}
                {(activeTab === 'podcasts' || activeTab === 'blog') && (
                    <div>
                        <label className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 mb-1 block">
                            {activeTab === 'podcasts' ? 'Duration' : 'Category'}
                        </label>
                        <input
                            className="w-full p-3 border border-neutral-200 font-serif focus:border-black focus:outline-none bg-white text-ink"
                            placeholder={activeTab === 'podcasts' ? '45 min' : 'Governance'}
                            value={manualForm.extra}
                            onChange={(e) => handleManualChange('extra', e.target.value)}
                        />
                    </div>
                )}

                {/* Link */}
                <div className={activeTab === 'books' ? 'md:col-span-2' : ''}>
                    <label className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 mb-1 block">
                        Link URL
                    </label>
                    <div className="relative">
                        <input
                            className="w-full p-3 border border-neutral-200 font-serif focus:border-black focus:outline-none bg-white text-ink"
                            placeholder="https://..."
                            value={manualForm.link}
                            onChange={(e) => handleManualChange('link', e.target.value)}
                        />
                    </div>
                </div>

                {/* Image URL */}
                <div className="md:col-span-2">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 mb-1 block">
                        Image URL
                    </label>
                    <input
                        className="w-full p-3 border border-neutral-200 font-serif focus:border-black focus:outline-none bg-white text-ink"
                        placeholder="https://..."
                        value={manualForm.imageUrl}
                        onChange={(e) => handleManualChange('imageUrl', e.target.value)}
                    />
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                    <label className="font-sans text-[10px] uppercase tracking-widest text-neutral-400 mb-1 block">
                        Description / Excerpt
                    </label>
                    <textarea
                        className="w-full p-3 border border-neutral-200 font-serif focus:border-black focus:outline-none bg-white text-ink h-24 resize-none"
                        placeholder="Short description..."
                        value={manualForm.description}
                        onChange={(e) => handleManualChange('description', e.target.value)}
                    />
                </div>
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    onClick={handleManualSubmit}
                    className="bg-black text-white px-8 py-3 font-sans text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-neutral-800 transition-colors"
                >
                    <Plus className="w-4 h-4" /> Save Content
                </button>
            </div>
        </div>
    );
};

export default ManualEntryForm;
