import React, { useState } from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, CheckCircle2, AlertCircle, PenTool, Code, Wand2, LayoutDashboard, BarChart3 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import DashboardAnalytics from './admin/DashboardAnalytics';
import ContentManager from './admin/ContentManager';
import ManualEntryForm from './admin/ManualEntryForm';
import MagicImporter from './admin/MagicImporter';
import EmbedImporter from './admin/EmbedImporter';

const AdminDashboard: React.FC = () => {
    const { books, podcasts, articles, addBook, removeBook, addPodcast, removePodcast, addArticle, removeArticle } = useData();
    const { logout } = useAuth();
    const navigate = useNavigate();

    // Dashboard View State
    const [currentView, setCurrentView] = useState<'content' | 'analytics'>('content');

    const [activeTab, setActiveTab] = useState<'books' | 'podcasts' | 'blog'>('books');
    const [mode, setMode] = useState<'magic' | 'manual' | 'embed'>('manual');

    // State passed between Embed and Magic Importer
    const [magicInitialUrl, setMagicInitialUrl] = useState('');

    const [formStatus, setFormStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    const handleUrlFound = (url: string) => {
        setMagicInitialUrl(url);
        setMode('magic');
        setFormStatus({ type: 'success', message: 'Embed link extracted! Analyzing...' });
        setTimeout(() => setFormStatus(null), 3000);
    };

    const handleContentSubmit = async (data: any) => {
        try {
            if (activeTab === 'books') {
                await addBook(data);
            } else if (activeTab === 'podcasts') {
                await addPodcast(data);
            } else if (activeTab === 'blog') {
                await addArticle(data);
            }
            setFormStatus({ type: 'success', message: 'Content added successfully!' });
        } catch (error) {
            setFormStatus({ type: 'error', message: 'Failed to add content. Try again.' });
        }
        setTimeout(() => setFormStatus(null), 3000);
    };

    return (
        <div className="min-h-screen bg-paper pt-32 pb-12 px-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 border-b border-neutral-200 pb-6 gap-6">
                    <div>
                        <h1 className="font-serif text-4xl text-ink">Dashboard</h1>
                        <p className="font-sans text-xs tracking-widest text-neutral-400 uppercase mt-2">Welcome back, Giorgio</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="bg-neutral-100 p-1 rounded-lg flex">
                            <button
                                onClick={() => setCurrentView('content')}
                                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded transition-all ${currentView === 'content' ? 'bg-white shadow-sm text-black' : 'text-neutral-400 hover:text-black'}`}
                            >
                                <LayoutDashboard className="w-3 h-3" /> Manager
                            </button>
                            <button
                                onClick={() => setCurrentView('analytics')}
                                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest rounded transition-all ${currentView === 'analytics' ? 'bg-white shadow-sm text-black' : 'text-neutral-400 hover:text-black'}`}
                            >
                                <BarChart3 className="w-3 h-3" /> Analytics
                            </button>
                        </div>

                        <button onClick={handleLogout} className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-red-500 hover:text-red-700">
                            <LogOut className="w-4 h-4" /> Logout
                        </button>
                    </div>
                </div>

                {currentView === 'analytics' ? (
                    <DashboardAnalytics />
                ) : (
                    <>
                        {/* Global Feedback Status */}
                        <AnimatePresence>
                            {formStatus && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className={`mb-6 p-4 flex items-center gap-2 text-sm font-bold border-l-4 ${formStatus.type === 'success' ? 'bg-green-50 text-green-700 border-green-500' : 'bg-red-50 text-red-700 border-red-500'}`}
                                >
                                    {formStatus.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                                    {formStatus.message}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* CONTROLS: Tabs & Modes */}
                        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8">
                            <div className="flex gap-8 border-b border-neutral-200 xl:border-none w-full xl:w-auto pb-4 xl:pb-0">
                                {['books', 'podcasts', 'blog'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => { setActiveTab(tab as any); }}
                                        className={`font-sans text-xs font-bold uppercase tracking-widest pb-2 border-b-2 transition-colors ${activeTab === tab ? 'border-black text-black' : 'border-transparent text-neutral-400'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-2 bg-neutral-100 p-1 rounded-lg w-full xl:w-auto overflow-x-auto">
                                <button
                                    onClick={() => { setMode('manual'); }}
                                    className={`flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-md transition-all flex-1 xl:flex-none ${mode === 'manual' ? 'bg-white shadow-sm text-black' : 'text-neutral-400 hover:text-neutral-600'}`}
                                >
                                    <PenTool className="w-3 h-3" /> Manual
                                </button>
                                <button
                                    onClick={() => { setMode('embed'); }}
                                    className={`flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-md transition-all flex-1 xl:flex-none ${mode === 'embed' ? 'bg-white shadow-sm text-black' : 'text-neutral-400 hover:text-neutral-600'}`}
                                >
                                    <Code className="w-3 h-3" /> Embed
                                </button>
                                <button
                                    onClick={() => { setMode('magic'); }}
                                    className={`flex items-center justify-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-widest rounded-md transition-all flex-1 xl:flex-none ${mode === 'magic' ? 'bg-white shadow-sm text-black' : 'text-neutral-400 hover:text-neutral-600'}`}
                                >
                                    <Wand2 className="w-3 h-3" /> Magic AI
                                </button>
                            </div>
                        </div>

                        {/* INPUT SECTIONS CONTAINER */}
                        <div className="bg-neutral-50 p-8 border border-neutral-200 mb-12 relative overflow-hidden transition-all duration-300 min-h-[400px]">

                            {mode === 'manual' && (
                                <ManualEntryForm
                                    activeTab={activeTab}
                                    onSubmit={handleContentSubmit}
                                    setFormStatus={setFormStatus}
                                />
                            )}

                            {mode === 'embed' && (
                                <EmbedImporter
                                    onUrlFound={handleUrlFound}
                                    setFormStatus={setFormStatus}
                                />
                            )}

                            {mode === 'magic' && (
                                <MagicImporter
                                    activeTab={activeTab}
                                    initialUrl={magicInitialUrl}
                                    onConfirm={handleContentSubmit}
                                    setFormStatus={setFormStatus}
                                />
                            )}

                            {/* Decorative Background */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-50 to-transparent pointer-events-none"></div>
                        </div>

                        {/* LIST SECTION */}
                        <ContentManager
                            activeTab={activeTab}
                            books={books}
                            podcasts={podcasts}
                            articles={articles}
                            removeBook={removeBook}
                            removePodcast={removePodcast}
                            removeArticle={removeArticle}
                        />
                    </>
                )}

            </div>
        </div>
    );
};

export default AdminDashboard;