import React, { useState } from 'react';
import { Plus, ChevronRight, Folder, FolderOpen } from 'lucide-react';
import AddModal from './AddModal';
import { useTasks } from '../context/TaskContext';
import Card from './Card';
import { motion, AnimatePresence } from 'framer-motion';
import TitleBar from './TitleBar';

const Layout: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { tasks, addTask, completeTask, ignoreTask, deleteTask, updateTaskContent } = useTasks();
    const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({});
    const [modalCategory, setModalCategory] = useState<string | undefined>(undefined);
    const [currentTime, setCurrentTime] = useState(new Date());

    React.useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleAdd = async (content: string, category: string) => {
        await addTask(content, category);
        // Automatically expand the category where the task was added
        setExpandedCategories(prev => ({
            ...prev,
            [category]: true
        }));
    };

    const toggleCategory = (category: string) => {
        setExpandedCategories(prev => ({
            ...prev,
            [category]: !prev[category]
        }));
    };

    const openModalWithCategory = (e: React.MouseEvent, category: string) => {
        e.stopPropagation();
        setModalCategory(category);
        setIsModalOpen(true);
    };

    const openModal = () => {
        setModalCategory(undefined);
        setIsModalOpen(true);
    };

    // Group tasks by category
    const categories = Array.from(new Set(tasks.map(t => t.category)));

    return (
        <div className="min-h-screen w-full bg-[#121212] text-white relative overflow-x-hidden pt-10">
            <TitleBar />
            {/* Animated Background blobs */}
            <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-600/30 rounded-full animate-color-shift mix-blend-screen opacity-60" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-yellow-600/30 rounded-full animate-color-shift-delayed mix-blend-screen opacity-60" />
            </div>

            <header className="relative z-10 p-8 flex justify-center items-center backdrop-blur-sm sticky top-0 border-b border-white/5">
                {/* Clock (Top Left) */}
                <div className="absolute left-8 flex flex-col items-start select-none opacity-80 hover:opacity-100 transition-opacity">
                    <span className="text-3xl hp-header-main leading-none animate-text-color-shift">
                        {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="text-xs text-white/40 font-mono pl-1 uppercase tracking-widest">
                        {currentTime.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
                    </span>
                </div>

                <div className="relative flex justify-center items-center py-4">
                    <span className="absolute text-5xl md:text-6xl hp-header-name text-white select-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-[90%] whitespace-nowrap drop-shadow-[0_0_25px_rgba(255,255,255,1)]">
                        Arshath's
                    </span>
                    <h1 className="relative z-10 text-2xl md:text-3xl font-black hp-header-main tracking-wider uppercase translate-y-1 select-none animate-text-color-shift">
                        Burden Dropping Room
                    </h1>
                </div>
                <button
                    onClick={openModal}
                    className="absolute right-8 px-5 py-2.5 z-20 rounded-xl border border-white/10 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2 group bg-white/10 hover:!bg-white hover:!text-black hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.8)]"
                >
                    <Plus className="text-white/70 group-hover:text-black transition-colors" size={18} />
                    <span className="text-white/90 group-hover:text-black font-medium text-sm">Add New Domain</span>
                </button>
            </header>

            <main className="relative z-10 p-8 w-full mx-auto">
                {tasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-[60vh] text-center text-white/30">
                        <p className="text-2xl">Room is empty.</p>
                        <p>Press + to drop a burden.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {categories.map(category => {
                            const isExpanded = expandedCategories[category];
                            const itemCount = tasks.filter(t => t.category === category).length;

                            return (
                                <div key={category} className="border-b border-white/5 last:border-0">
                                    <button
                                        onClick={() => toggleCategory(category)}
                                        className="flex items-center gap-4 group w-full text-left py-6 hover:bg-white/5 px-4 rounded-2xl transition-all relative"
                                    >
                                        <div className={`w-10 h-10 flex items-center justify-center rounded-full border border-yellow-500/30 bg-yellow-500/5 text-yellow-400 transition-all duration-300 group-hover:bg-yellow-500 group-hover:text-black group-hover:shadow-[0_0_20px_#fbbf24] animate-text-color-shift ${isExpanded ? 'rotate-90' : 'rotate-0'}`}>
                                            <ChevronRight size={20} className="ml-0.5" strokeWidth={3} />
                                        </div>

                                        <div className="flex items-center gap-3 flex-1">
                                            {isExpanded ? <FolderOpen size={24} className="text-yellow-500/80" /> : <Folder size={24} className="text-white/40" />}
                                            <h2 className="text-lg font-bold text-white/80 group-hover:text-yellow-100 transition-colors">{category}</h2>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <span className="text-sm px-4 py-1.5 rounded-full bg-white/5 text-white/40 border border-white/5">
                                                {itemCount} {itemCount === 1 ? 'burden' : 'burdens'}
                                            </span>
                                            {/* Quick Add Button */}
                                            <div
                                                onClick={(e) => openModalWithCategory(e, category)}
                                                className="p-2 rounded-full bg-white/10 hover:bg-yellow-500 hover:text-black transition-all hover:scale-110 active:scale-95 hover-animate-color-shift"
                                                title={`Add to ${category}`}
                                            >
                                                <Plus size={20} />
                                            </div>
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                className="overflow-hidden"
                                            >
                                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-10 px-4 pb-12 pt-2">
                                                    {tasks.filter(t => t.category === category).map(task => (
                                                        <Card
                                                            key={task.id}
                                                            task={task}
                                                            onComplete={completeTask}
                                                            onIgnore={ignoreTask}
                                                            onDelete={deleteTask}
                                                            onUpdate={updateTaskContent}
                                                        />
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            );
                        })}
                    </div>
                )}
            </main>

            <AddModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onAdd={handleAdd}
                initialCategory={modalCategory}
            />
        </div>
    );
};

export default Layout;
