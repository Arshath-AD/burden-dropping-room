import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Ban, Edit2, Trash2 } from 'lucide-react';
import { type Task } from '../api';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface CardProps {
    task: Task;
    onComplete: (id: string) => void;
    onIgnore: (id: string) => void;
    onDelete: (id: string) => void;
    onUpdate: (id: string, content: string) => void;
}

export function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

const Card: React.FC<CardProps> = ({ task, onComplete, onIgnore, onDelete, onUpdate }) => {
    const [editContent, setEditContent] = useState(task.content);

    const handleSave = () => {
        if (editContent !== task.content) {
            onUpdate(task.id, editContent);
        }
    };

    const isPending = task.status === 'pending';
    const isCompleted = task.status === 'completed';
    const isIgnored = task.status === 'ignored';

    // Base colors for Glassmorphism Window
    let windowBorder = "border-white/10";
    let windowBg = "bg-[#1e1e1e]/80"; // Dark editor bg

    if (isCompleted) {
        windowBorder = "border-green-500/30";
        windowBg = "bg-green-900/20";
    } else if (isIgnored) {
        windowBorder = "border-gray-500/30";
        windowBg = "bg-gray-800/40";
    }

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            className={cn(
                "relative rounded-xl overflow-hidden shadow-2xl backdrop-blur-xl border transition-all duration-300 flex flex-col min-h-[500px]",
                windowBorder,
                windowBg
            )}
        >
            {/* Window Title Bar */}
            <div className="bg-white/5 border-b border-white/5 p-4 flex items-center gap-4">
                {/* Traffic Lights */}
                <div className="flex items-center gap-2">
                    {/* Close / Delete (Red) */}
                    <button
                        onClick={() => onDelete(task.id)}
                        className="w-3.5 h-3.5 rounded-full bg-[#FF5F56] hover:bg-[#FF5F56]/80 flex items-center justify-center group"
                        title="Delete"
                    >
                        <X size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
                    </button>

                    {/* Minimize / Ignore (Yellow) */}
                    {isPending && (
                        <button
                            onClick={() => onIgnore(task.id)}
                            className="w-3.5 h-3.5 rounded-full bg-[#FFBD2E] hover:bg-[#FFBD2E]/80 flex items-center justify-center group"
                            title="Ignore"
                        >
                            <Ban size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
                        </button>
                    )}

                    {/* Maximize / Complete (Green) */}
                    {isPending && (
                        <button
                            onClick={() => onComplete(task.id)}
                            className="w-3.5 h-3.5 rounded-full bg-[#27C93F] hover:bg-[#27C93F]/80 flex items-center justify-center group"
                            title="Complete"
                        >
                            <Check size={8} className="text-black/50 opacity-0 group-hover:opacity-100" />
                        </button>
                    )}
                </div>

                {/* Window Title */}
                <div className="flex-1 text-center pr-12">
                    <span className="text-xs font-medium text-white/50 font-mono tracking-wide">{task.category} — {new Date(task.createdAt).toLocaleDateString()}</span>
                </div>
            </div>

            {/* Editor Content Area */}
            <div className="flex-1 p-0 relative">
                {isPending ? (
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        onBlur={handleSave}
                        className="w-full h-full bg-transparent p-8 text-2xl font-light leading-relaxed resize-none focus:outline-none text-white/90 placeholder-white/20 font-sans"
                        placeholder="Start typing..."
                        spellCheck={false}
                    />
                ) : (
                    <div className="p-8 h-full overflow-y-auto">
                        <p className={cn("text-2xl font-light leading-relaxed whitespace-pre-wrap", isCompleted ? "text-green-200/80" : "text-gray-400")}>
                            {task.content}
                        </p>
                        {isCompleted && <div className="mt-8 flex items-center gap-2 text-green-400/50 text-sm font-mono"><Check size={16} /> Completed</div>}
                        {isIgnored && <div className="mt-8 flex items-center gap-2 text-gray-400/50 text-sm font-mono"><Ban size={16} /> Ignored</div>}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default Card;
