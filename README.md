# BAHR-AI — A Digital Education Initiative

> *"Quality AI education should not be a privilege. Our mission is to make AI learning accessible to everyone through free educational resources and an affordable ₹1-per-course learning model."*

An AI-ready learning platform combining **32 curated free courses** across 8 categories, **5 guided learning pathways**, local progress tracking, and the **IPNIA Study Series** (4 structured PDF volumes with an interactive browser PDF reader).

## Features

- **32 Curated Free Courses (Categories A–H):** Verified resources from Google, Microsoft Learn, IBM SkillsBuild, Kaggle, Hugging Face, NVIDIA, DeepLearning.AI, Khan Academy, SWAYAM Plus, IndiaAI, Harvard & MIT.
- **5 Structured Learning Pathways:** Guided journeys with numbered milestone tracking.
- **BAHR-AI Study Modules (IPNIA Series):** Four full-length volumes (*The Art of Asking*, *AI-Powered Business Innovation*, *Creative AI Mastery*, and *Platform Mastery*) with extracted original covers, verified table-of-contents navigation, interactive `pdfjs-dist` viewer, and offline PDF downloads.
- **My Learning Tracker:** Browser `localStorage` bookmarking and completion state (`bahr_ai_learning_state_v1`).
- **Two-Phase Accessibility Model:** ₹0 curated free library strictly separated from the proposed future ₹1 structured micro-course track.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & GitHub Pages Deployment

The repository deploys to GitHub Pages (`gh-pages` branch) with Vite `BASE_URL` asset resolution, `.nojekyll`, and automatic SPA `404.html` redirect handling.

```bash
npm run build        # Default root (/) build
npm run build:pages  # GitHub Pages (/bahr-ai/) subpath build
```
