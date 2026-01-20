import { ipcRenderer, contextBridge } from 'electron'

// --------- Expose some API to the Renderer process ---------
contextBridge.exposeInMainWorld('electron', {
    on: (channel: string, callback: (event: any, ...args: any[]) => void) => {
        ipcRenderer.on(channel, (_, ...args) => callback(_, ...args))
    },
    off: (channel: string, callback: (...args: any[]) => void) => {
        ipcRenderer.removeListener(channel, (_, ...args) => callback(_, ...args))
    },
    // Window Controls
    close: () => ipcRenderer.send('window:close'),
    minimize: () => ipcRenderer.send('window:minimize'),
    maximize: () => ipcRenderer.send('window:maximize'),
    // Data Persistence
    tasks: {
        read: () => ipcRenderer.invoke('tasks:read'),
        create: (task: any) => ipcRenderer.invoke('tasks:create', task),
        update: (id: string, updates: any) => ipcRenderer.invoke('tasks:update', { id, updates }),
        delete: (id: string) => ipcRenderer.invoke('tasks:delete', id),
    }
})
