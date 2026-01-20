import React from 'react';

const TitleBar: React.FC = () => {
    const handleClose = () => {
        window.electron?.close();
    };

    const handleMinimize = () => {
        window.electron?.minimize();
    };

    const handleMaximize = () => {
        window.electron?.maximize();
    };

    return (
        <div className="fixed top-0 left-0 right-0 h-10 z-50 flex items-center px-4 select-none app-drag-region">
            <div className="flex gap-2 app-no-drag">
                <button
                    onClick={handleClose}
                    className="w-3 h-3 rounded-full bg-[#ff5f56] hover:bg-[#ff5f56]/80 transition-colors shadow-inner flex items-center justify-center group"
                >
                    <span className="opacity-0 group-hover:opacity-100 text-[8px] text-black/60 font-bold">✕</span>
                </button>
                <button
                    onClick={handleMinimize}
                    className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:bg-[#ffbd2e]/80 transition-colors shadow-inner flex items-center justify-center group"
                >
                    <span className="opacity-0 group-hover:opacity-100 text-[8px] text-black/60 font-bold">−</span>
                </button>
                <button
                    onClick={handleMaximize}
                    className="w-3 h-3 rounded-full bg-[#27c93f] hover:bg-[#27c93f]/80 transition-colors shadow-inner flex items-center justify-center group"
                >
                    <span className="opacity-0 group-hover:opacity-100 text-[8px] text-black/60 font-bold">＋</span>
                </button>
            </div>
        </div>
    );
};

export default TitleBar;
