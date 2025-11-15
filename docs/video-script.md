# Topic Search Walkthrough Script (2 Minutes)

## 1. Introduction (0:001:00)
- "Hi, I'm <your name>. In this short video I'll walk you through the Topic Search Catalogue UI."
- "We'll explore how to run the app locally, how the search works, and how you can extend it."

## 2. Project Setup (0:300:50)
- Show terminal with `npm install` and `npm run dev`.
- Mention the Vite dev server URL (e.g., `http://localhost:5173`).

## 3. UI Overview (0:501:15)
- Display the main page: gradient background, header, and search input.
- Highlight the topic cards with names and categories.

## 4. Filtering Demo (1:151:35)
- Type "thermo" to show "Thermodynamics" appearing.
- Clear the input to show all topics again.
- Type "xyz" to trigger the "No topics found." message.

## 5. Code Highlights (1:351:55)
- Briefly show `TopicSearch.jsx`.
- Explain use of `useState` for input and `useMemo` for filtered list.
- Point out inline styles and how to swap to CSS modules if desired.

## 6. Wrap-Up (1:552:00)
- "Thanks for watching! Check the README for setup steps and ideas on extending the feature."
