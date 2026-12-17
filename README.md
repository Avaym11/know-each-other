# How Well Do You Know Each Other?

A React + Vite + Firebase Firestore quiz web app for **Couples**, **Friends**, and **Family** featuring:
- Username-only login (no Gmail required) with live availability check and optional 4-digit PIN
- Gen-Z styled Welcome screen & category selector
- Personalized 8-question builder where each player types their real answer and chooses **Auto options** or **Custom options** for the 3 decoy choices
- Real-time synced **Waiting Lock** via Firestore `onSnapshot` (results unlock on both devices only after both players finish)
- Category-specific result messages for matching scores, perfect 8/8 scores, and different scores

## Quick Start in VS Code

1. **Open the folder** `know-each-other` in VS Code.
2. **Install dependencies** in the VS Code terminal:
   ```bash
   npm install
   ```
3. **Connect Firebase Firestore:**
   - Go to [Firebase Console](https://console.firebase.google.com/) and create a project.
   - Enable **Firestore Database** (start in test mode while developing).
   - Go to **Project Settings -> Your apps -> Add Web App** and copy the config values into `.env`.
4. **Run the app:**
   ```bash
   npm run dev
   ```
   Open the local URL shown in the terminal (usually `http://localhost:5173`). To test two devices locally, open one normal tab and one Incognito tab.
