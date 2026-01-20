# Setup Guide for Burden Dropping Room

## Prerequisites

- Node.js (v20+ recommended)
- npm

## Installation

1.  Clone the repository or navigate to the project directory.
2.  Install dependencies:

    ```bash
    npm install
    ```

## Development

To run the application in development mode (Client + Server):

```bash
npm run dev
```

This will start:
-   Express server on `http://localhost:3001`
-   Vite development server on `http://localhost:5173`

## Building for Production

To build the application and create a Linux `.deb` package:

```bash
npm run dist
```

The output file will be located at:
`dist_electron/burden-dropping-room_0.0.0_amd64.deb`

## Installing the Application

To install the generated `.deb` package:

```bash
sudo dpkg -i dist_electron/burden-dropping-room_0.0.0_amd64.deb
```

If you encounter dependency errors:

```bash
sudo apt-get install -f
```

## Running the Installed Application

You can launch the application from your application menu or by running:

```bash
burden-dropping-room
```