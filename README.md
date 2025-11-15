# Topic Search Catalogue UI

A lightweight React application that mimics TOTLE's catalogue topic browser. It provides an inline search box that filters topic cards instantly as the user types.

## Features
- Search-as-you-type filtering (case-insensitive)
- Graceful empty-state messaging when no topics match the query
- Clean, responsive card layout with minimal dependencies

## Prerequisites
- [Node.js](https://nodejs.org/) 18 or later (includes `npm`)

## Getting Started
1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Start the development server**
   ```bash
   npm run dev
   ```
3. **Open the app**
   Vite will print a local URL (typically `http://localhost:5173`). Open it in your browser to interact with the topic search experience.

## Project Structure
```
src/
├── App.jsx               // App wrapper that renders page shell and TopicSearch component
├── components/
│   └── TopicSearch.jsx   // Core search component with filtering logic and card layout
├── index.css             // Global styles (reset + typography)
└── main.jsx              // React entry point
```

## How the Topic Search Works
1. `TopicSearch` stores the current search text in component state using `useState`.
2. `useMemo` derives a filtered list of topics each time the query changes, trimming whitespace and matching names case-insensitively.
3. Matching topics render as cards. When the filtered array is empty, a friendly "No topics found." message appears.

## Video Walkthrough (2 minutes)
The repository expects a short explainer video covering:
1. App overview and goals (30s)
2. Component architecture (45s)
3. Filtering logic demo (30s)
4. Styling notes and extensibility (15s)

> **Recording tip:** Use a screen recorder (e.g., OBS, Loom) and store the final file at `docs/topic-search-walkthrough.mp4`. Mention how to run the app locally and showcase at least one successful and one empty search.

A ready-to-use narration script is provided in `docs/video-script.md`.

## Next Steps
- Expand the topic dataset from an API.
- Add category filters or sorting.
- Persist user search history for quick recall.
