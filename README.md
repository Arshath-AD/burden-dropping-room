# ⚡ Arshath's Burden Dropping Room

> "Drop your burdens and let the magic handle them."

A highly stylized, privacy-focused task management application that blends **Magical Aesthetics** with **Developer Nostalgia**.

![App Preview](file:///home/arshathad/.gemini/antigravity/brain/b624390e-3a74-4415-aef6-f0158730f245/burden_app_verification_3_1768848747943.webp)

## 🔮 Concept

This isn't just a To-Do list. It's a **Room**.
A digital sanctuary where you "drop" your mental loads (tasks) into specific domains (categories). The interface is designed to feel alive, breathing with color and light.

## ✨ Key Features

### 🎨 The "Magical OS" Aesthetic
-   **Harry Potter Header**: Custom `Harry P` font with a dynamic **Color-Shifting Title** that cycles through the rainbow.
-   **Living Background**: Animated blobs of light that breathe (pulse opacity) and shift colors continuously.
-   **Custom Cursors**:
    -   🪄 **Default**: A Golden Arrow with a sharp black outline.
    -   ✨ **Pointer**: A Golden Hand for interactions.
-   **Real-Time Clock**: A magical clock in the corner keeping you tethered to reality.

### 💻 Developer-Centric UI
-   **Text Editor Modal**: Adding a task feels like opening a terminal window.
    -   Dark Monokai-inspired theme.
    -   **Traffic Lights**: Red/Yellow/Green window controls.
    -   **Shell Commands**: Buttons labeled like `cd ./next_step` and `commit`.
-   **Traffic Light Cards**: Each task card has macOS-style traffic light controls:
    -   🔴 **Red**: Delete the burden.
    -   🟡 **Yellow**: Ignore/Defer.
    -   🟢 **Green**: Complete/Conquer.

### 🕹️ Interactive Elements
-   **Magical Arrows**: Category expanders that ignite with golden fire on hover.
-   **Disco Quick-Add**: The `+` button dances with a rapid color spectrum animation when hovered.
-   **Smart Collapsing**: Folders stay closed by default to keep the room tidy, auto-expanding only when you drop a new burden.

## 🛠️ Tech Stack

-   **Frontend**: React (TypeScript) + Vite
-   **Styling**: Tailwind CSS + Custom CSS Keyframes
-   **Motion**: Framer Motion (for smooth category expansion)
-   **Icons**: Lucide React
-   **Fonts**: `Harry P` (via CDN) & `Inter`

## 🚀 Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Enter the Room (Web Mode)**
    ```bash
    npm run dev
    ```

## 🖥️ Desktop App (Electron)

The project includes a native Electron shell for a distraction-free experience.

### Features
-   **Borderless Window**: Custom frameless design with dark theme integration.
-   **Traffic Light Controls**: Custom implementation of Close/Minimize/Maximize.
-   **Offline Capable**: Runs entirely locally.

### Development
Launch the Electron app in dev mode (hot-reload enabled):
```bash
npm run dev
```
*(This starts both the Vite local server and the Electron main process)*

### Build Installer (Linux)
Generate standalone installers (`AppImage` & `.deb`):
```bash
npm run dist
```
The executables will be generated in `release/x.x.x/`:
-   **AppImage**: `Burden Dropping Room-x.x.x.AppImage` (Portable)
-   **.deb**: `burden-dropping-room_x.x.x_amd64.deb` (Native Install)

### Installation (.deb)
```bash
sudo dpkg -i release/x.x.x/burden-dropping-room_x.x.x_amd64.deb
burden-dropping-room
```

## 💾 Data Persistence
-   **Web Mode**: Uses `server.js` (localhost:3001) for data.
-   **Desktop Mode**: Uses **Offline IPC**. Tasks are saved directly to your system's `AppData` folder (`tasks.json`). No server required.

## 🔮 Drop a Burden
1.  Click **"Add New Domain"** or the **Disco +** button.
2.  Type your domain (e.g., `Work`, `Life`).
3.  `commit` your burden description.

## 🎩 Customizations

-   **Animations**: All color shifts use the `hue-rotate` filter in `index.css`.
-   **Cursors**: SVGs are embedded directly in CSS as Data URIs for performance.
-   **Data**: Currently uses local state (or connect your own backend in `api.ts`).

---
*Created by Arshath with the help of Antigravity.*
