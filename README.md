# GMAT Focus Prep — Samsung S24 Ultra App

## What this is
A Progressive Web App (PWA) that installs on your Samsung S24 Ultra like a native app — fullscreen, offline-capable, home screen icon, no Play Store needed.

---

## Installation (5 minutes)

### Option A: Serve from your Mac (Recommended for testing)
1. On your Mac, open Terminal in this folder
2. Run: `python3 -m http.server 8080`
3. Find your Mac's local IP: `ipconfig getifaddr en0`
4. On your S24 Ultra, open Chrome and go to: `http://YOUR_MAC_IP:8080`
5. Tap ⋮ menu → "Add to Home screen"
6. Done — tap the icon on your home screen!

### Option B: Host on any free service (for permanent use)

**Netlify (Free, 2 minutes):**
1. Go to netlify.com → Sign up free
2. Drag this entire folder to the Netlify deploy area
3. Get a URL like `https://your-app.netlify.app`
4. Open that URL on your S24 Ultra in Chrome
5. Tap ⋮ → "Add to Home screen"

**GitHub Pages (Free, 5 minutes):**
1. Create a repo on github.com
2. Upload all files in this folder
3. Go to Settings → Pages → Deploy from main branch
4. Open the GitHub Pages URL on your phone

---

## Setting Up in the App

1. **Open Settings** (⚙️ top right) and enter your Anthropic API key
   - Get one from: console.anthropic.com (~$5 credit lasts weeks)

2. **Upload your PDFs** → Upload tab
   - Tap the PDF area and choose your GMAT guide
   - Set page ranges for Easy/Medium/Hard questions
   - Enter answer key page numbers
   - Tap "Extract with AI" — takes 1-3 mins

3. **Practice** → Home tab → Begin Session

---

## S24 Ultra Special Features in the App

- **S Pen Annotation**: ✏️ button appears during practice — draw on questions
  - Pressure sensitivity supported (writes thicker with more pressure)
  - Tap the button again to clear annotations

- **Haptic Feedback**: Phone vibrates on correct (happy pattern) / wrong (error pattern)

- **Auto-Pause Timer**: Timer pauses when you switch apps or screen turns off

- **Large Screen Layout**: Optimized for the 6.8" display with comfortable reading font

---

## Features

| Feature | Description |
|---|---|
| 📄 PDF Upload | AI extracts all questions from your 4 official GMAT guides |
| ⏱ Per-Question Timer | Stopwatch with color warnings (yellow >2.5min, red >3min) |
| 🔁 Retry Mode | Select wrong questions and attempt them again |
| 💡 AI Explanations | Option-by-option explanations from Claude |
| 🗂 Error Log | Track all mistakes with tags (Concept Gap, Silly Mistake, etc.) |
| 📝 S Pen Notes | Annotate questions with the S Pen, pressure-sensitive |
| 📊 Dashboard | Trend charts, subject breakdown, score estimate |
| 🔥 Streak Heatmap | 50-day progress visualization |
| 📴 Offline | Works without internet after first load |
| 💾 Local Storage | All data stored on your phone (IndexedDB) |

---

## Data & Privacy
- All questions, sessions, and errors stored in **your phone's browser storage**
- Only Anthropic's API is called (for PDF extraction + explanations)
- Your API key is stored locally on your device

---

## Troubleshooting

**App not installing?**
→ Use Google Chrome (not Samsung Browser) for best PWA support

**PDF extraction fails?**
→ Check your API key in Settings
→ Make sure page ranges are correct

**Questions not showing?**
→ Go to Upload tab, check guide status cards

**Clear all data?**
→ Settings → Reset All Data
