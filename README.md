# ⚡ KeyFlow — Practice. Type. Improve.

KeyFlow is a modern, feature-rich typing mastery platform designed to help you boost your WPM, accuracy, and muscle memory. Built with React, TypeScript, Vite, Tailwind CSS, and Web Audio API acoustics.

---

## ✨ Features

- **🏎️ Speed & Accuracy Engine**:
  - Distinguishes **Raw WPM** vs **Net WPM** (standard 5-character word calculation with real-time error penalties).
  - Calculates accuracy %, CPM, consistency %, backspace count, and elapsed time.
  - Multiple test modes: *Normal Words, Random Words, Sentences, Paragraphs, Code Syntax, Numbers, Symbols, Custom Text, and Zen Mode*.
  - Configurable test durations: 15s, 30s, 60s, 120s, 180s, 300s, 600s.

- **⌨️ Interactive Virtual Keyboard & Finger Placement**:
  - Live keystroke tracking with active finger placement guidance (color-coded for all 10 fingers).
  - Accuracy Heatmap showing historical error rates for individual keys.

- **🎯 Targeted Practice Hub**:
  - **Weak-Key Drill Generator**: Automatically isolates your most mistyped characters and builds targeted training exercises.
  - **Developer Code Typing**: Practice authentic syntax across 10 programming languages (TypeScript, JavaScript, Python, HTML, CSS, SQL, Java, C++, JSON).
  - **Speed Sprint & Flawless Accuracy**: High-velocity runs and zero-mistake survival challenges.

- **📚 Touch Typing Curriculum**:
  - 15 step-by-step touch typing lessons from home-row fundamentals to advanced punctuation and speed drills with 3-star mastery ratings.

- **🔊 Tactile Acoustic Synthesizer**:
  - Web Audio API sound generator with switchable sound profiles: *Deep Thock*, *Mechanical Click*, *Modern*, *Bubble Pop*, and *Silent*.

- **📊 Analytics & Personal Bests**:
  - Interactive speed and accuracy trajectory charts powered by Recharts.
  - Personal record tracking categorized across all test durations.
  - Daily challenge with streak counter.

- **💾 Offline-First & Privacy**:
  - IndexedDB & `localStorage` persistence with complete JSON Data Export and Import tools.

---

## 🚀 GitHub Pages Deployment

This repository includes an automated GitHub Actions workflow to deploy the app to GitHub Pages.

### Setup GitHub Pages in your repository:
1. Go to your repository settings on GitHub (**Settings** > **Pages**).
2. Under **Build and deployment** > **Source**, select **GitHub Actions**.
3. Push changes to `main` or `master` branch (or run the workflow manually from the **Actions** tab).
4. Your site will automatically build and publish to:
   ```
   https://<your-username>.github.io/<your-repository-name>/
   ```

---

## 💻 Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/<your-username>/<your-repository-name>.git
   cd <your-repository-name>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

4. **Build for production**:
   ```bash
   npm run build
   ```
   The static production output will be generated inside `dist/`.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Tab</kbd> or <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Quick restart current test |
| <kbd>Esc</kbd> | Reset / Exit active test |

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Sound**: Web Audio API Synthesizer

---

## 📄 License

MIT © KeyFlow
