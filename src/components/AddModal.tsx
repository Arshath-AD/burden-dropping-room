import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface AddModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (content: string, category: string) => void;
    initialCategory?: string;
}

const AddModal: React.FC<AddModalProps> = ({ isOpen, onClose, onAdd, initialCategory }) => {
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('');
    const [step, setStep] = useState<'category' | 'content'>('category');

    // Update state when modal opens
    React.useEffect(() => {
        if (isOpen) {
            if (initialCategory) {
                setCategory(initialCategory);
                setStep('content');
            } else {
                setCategory('');
                setStep('category');
            }
            setContent('');
        }
    }, [isOpen, initialCategory]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content || !category) return;
        onAdd(content, category);
        setContent('');
        setCategory('');
        setStep('category'); // Reset
        onClose();
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (category.trim()) setStep('content');
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
                    />

                    {/* Modal Container (Text Editor Window) */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="fixed inset-0 m-auto w-full max-w-md h-fit z-50 p-6 pointer-events-none"
                    >
                        <div className="pointer-events-auto relative overflow-hidden rounded-xl bg-[#1e1e1e] shadow-2xl border border-white/10 font-mono">
                            {/* Window Header (Traffic Lights) */}
                            <div className="bg-[#2d2d2d] px-4 py-3 border-b border-black/50 flex items-center justify-between">
                                <div className="flex gap-2">
                                    <button onClick={onClose} className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 transition-colors shadow-inner" />
                                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-inner" />
                                    <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-inner" />
                                </div>
                                <div className="text-white/30 text-xs font-medium select-none">
                                    {step === 'category' ? 'new_domain.txt' : 'burden_details.md'}
                                </div>
                                <div className="w-10" /> {/* Spacer for centering */}
                            </div>

                            <div className="p-6">
                                <form onSubmit={step === 'category' ? handleNext : handleSubmit}>
                                    {step === 'category' ? (
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-white/50 text-xs mb-2 ml-1">
                                                    Enter New Domain
                                                </label>
                                                <input
                                                    autoFocus
                                                    type="text"
                                                    placeholder="e.g. Work"
                                                    value={category}
                                                    onChange={(e) => setCategory(e.target.value)}
                                                    className="w-full bg-[#1e1e1e] border border-white/10 rounded px-3 py-2 text-white placeholder-white/20 focus:outline-none focus:border-yellow-500/50 transition-colors text-sm font-mono"
                                                />
                                            </div>
                                            <div className="flex justify-end">
                                                <button
                                                    type="submit"
                                                    disabled={!category.trim()}
                                                    className="bg-white/10 hover:bg-white/20 text-white text-xs px-4 py-2 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                                >
                                                    <span>cd ./next_step</span>
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-white/50 text-xs mb-2 ml-1">
                                                    Burden Description
                                                </label>
                                                <textarea
                                                    autoFocus
                                                    placeholder="Write content..."
                                                    rows={6}
                                                    value={content}
                                                    onChange={(e) => setContent(e.target.value)}
                                                    className="w-full bg-[#1e1e1e] border border-white/10 rounded px-3 py-2 text-white placeholder-white/20 focus:outline-none focus:border-yellow-500/50 transition-colors text-sm font-mono resize-none leading-relaxed"
                                                />
                                            </div>
                                            <div className="flex justify-end">
                                                <button
                                                    type="submit"
                                                    disabled={!content.trim()}
                                                    className="bg-green-600/80 hover:bg-green-600 text-white text-xs px-4 py-2 rounded transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center gap-2"
                                                >
                                                    <span>commit --m "Drop Burden"</span>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </form>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default AddModal;
