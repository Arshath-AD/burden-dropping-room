import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import fs from 'node:fs/promises'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

process.env.APP_ROOT = join(__dirname, '..')

// 🚧 Use ['ENV_NAME'] avoid vite:define plugin - Vite@2.x
export const VITE_DEV_SERVER_URL = process.env['VITE_DEV_SERVER_URL']
export const MAIN_DIST = join(process.env.APP_ROOT, 'dist-electron')
export const RENDERER_DIST = join(process.env.APP_ROOT, 'dist')

process.env.VITE_PUBLIC = VITE_DEV_SERVER_URL ? join(process.env.APP_ROOT, 'public') : RENDERER_DIST

let win: BrowserWindow | null

function createWindow() {
    win = new BrowserWindow({
        width: 1200,
        height: 800,
        frame: false, // Borderless window
        transparent: false, // Set to true if you want actual transparency, but dark theme usually works better with false + bg color
        backgroundColor: '#121212', // Match the app theme
        icon: join(process.env.VITE_PUBLIC || '', 'electron-vite.svg'),
        webPreferences: {
            preload: join(__dirname, 'preload.mjs'),
            nodeIntegration: false,
            contextIsolation: true,
        },
    })

    // Test active push message to Renderer-process.
    win.webContents.on('did-finish-load', () => {
        win?.webContents.send('main-process-message', (new Date).toLocaleString())
    })

    if (VITE_DEV_SERVER_URL) {
        win.loadURL(VITE_DEV_SERVER_URL)
        win.webContents.openDevTools({ mode: 'detach' })
    } else {
        // win.loadFile('dist/index.html')
        win.loadFile(join(RENDERER_DIST, 'index.html'))
    }

    // Handle Window Controls
    ipcMain.on('window:close', () => win?.close())
    ipcMain.on('window:minimize', () => win?.minimize())
    ipcMain.on('window:maximize', () => {
        if (win?.isMaximized()) {
            win?.unmaximize()
        } else {
            win?.maximize()
        }
    })

    // Handle Data Persistence (IPC)
    const DB_PATH = join(app.getPath('userData'), 'tasks.json')

    // Helper to read data
    const readTasks = async () => {
        try {
            const data = await fs.readFile(DB_PATH, 'utf-8')
            return JSON.parse(data)
        } catch (error) {
            return []
        }
    }

    // Helper to write data
    const writeTasks = async (data: any[]) => {
        await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2))
    }

    ipcMain.handle('tasks:read', async () => {
        return await readTasks()
    })

    ipcMain.handle('tasks:create', async (_, task) => {
        const tasks = await readTasks()
        const newTask = {
            id: Date.now().toString(),
            ...task,
            createdAt: new Date().toISOString(),
            status: 'pending',
            completedAt: null
        }
        tasks.push(newTask)
        await writeTasks(tasks)
        return newTask
    })

    ipcMain.handle('tasks:update', async (_, { id, updates }) => {
        const tasks = await readTasks()
        const index = tasks.findIndex((t: any) => t.id === id)
        if (index > -1) {
            tasks[index] = { ...tasks[index], ...updates }
            await writeTasks(tasks)
            return tasks[index]
        }
        throw new Error('Task not found')
    })

    ipcMain.handle('tasks:delete', async (_, id) => {
        const tasks = await readTasks()
        const newTasks = tasks.filter((t: any) => t.id !== id)
        await writeTasks(newTasks)
        return { success: true }
    })
}

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})

app.on('activate', () => {
    // On OS X it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow()
    }
})

app.whenReady().then(createWindow)
