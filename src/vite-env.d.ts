/// <reference types="vite/client" />
/// <reference types="vite-plugin-electron/electron-env" />

interface Window {
    electron: {
        close: () => void;
        minimize: () => void;
        maximize: () => void;
        on: (channel: string, callback: any) => void;
        off: (channel: string, callback: any) => void;
        tasks: {
            read: () => Promise<any[]>;
            create: (task: any) => Promise<any>;
            update: (id: string, updates: any) => Promise<any>;
            delete: (id: string) => Promise<any>;
        }
    }
}
