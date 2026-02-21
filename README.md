# Flim.ai Image Viewer

A minimal web application that searches and displays horror-themed images and videos from the Flim.ai API.

## Features

- Search for images using the Flim.ai API
- Display thumbnails in a responsive grid layout
- Autoplay videos when available
- Access from multiple devices on the same network

## Setup

Install dependencies:

```bash
npm install
```

## Running the Application

You need to run both the proxy server and the Vite dev server:

**Terminal 1 - Proxy Server:**
```bash
npm run server
```

**Terminal 2 - Vite Dev Server:**
```bash
npm run dev
```

## Access

- **Local:** http://localhost:5173
- **Network:** http://[YOUR_IP]:5173 (e.g., http://192.168.1.72:5173)

## Tech Stack

- Vite + TypeScript
- Express (proxy server to bypass CORS)
- Vanilla CSS with dark/light mode support
