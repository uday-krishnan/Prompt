# EasyHelp ♿ - Senior Accessibility Digital Assistant

## DEMO LINK
[LINK](https://prompt-plum-psi.vercel.app/)
> **Simple help for everyday life**  
> A complete, responsive, and deployable web application designed specifically for elderly individuals (aged 60+).

---

## 🎯 Core Problem

Modern websites and software applications are often too complicated for elderly users. Common obstacles include:
- Complicated, nested navigation menus
- Tiny typography and microscopic buttons
- Low visual contrast and illegible font choices
- Memory difficulty regarding daily medication and tasks
- Friction when needing to call family members or doctor urgently
- Intimidating technology requiring constant outside assistance

---

## 💡 Core Solution

**EasyHelp** is a simple, accessible digital assistant built around elderly users. It requires zero learning curve and allows users to understand the entire dashboard within **5 seconds**.

Users can easily:
1. **View & Manage Daily Reminders**: Never miss daily medication or appointments.
2. **Contact Trusted People instantly**: One-tap direct dialing for family and doctors.
3. **Emergency Assistance Safeguard**: Obvious, safety-confirmed emergency help triggers.
4. **Speech-to-Text Voice Engine**: Interact with the web application entirely using hands-free voice commands.
5. **Dynamic Text Size Adjustment**: Seamlessly scale typography size (A−, A, A+) without breaking responsive layouts.
6. **High Contrast Mode**: Instant WCAG AAA high-contrast toggle for maximum visual clarity.

---

## ✨ Features

- 🎤 **Speech-to-Text Voice Commands**: Built with the Web Speech API (`SpeechRecognition`). Supports voice commands like *"Show reminders"*, *"Open contacts"*, *"Help"*, *"Emergency"*, *"Increase text size"*. Includes visual status badges (`Idle`, `Listening...`, `Processing...`, `Voice captured`), browser fallback warnings, and manual command entry.
- 🔔 **Reminders Management**: Pre-populated with realistic demo data (Take Medicine, Doctor Appointment, Drink Water). Add new reminders with date/time, or delete completed ones. Persisted in `localStorage`.
- 📞 **Trusted Contacts**: Pre-populated family and doctor contacts with `<a href="tel:...">` direct call integration. Add and delete contacts easily.
- 🆘 **Emergency Assistance**: Clear help screen with family call, doctor call, and prominent red emergency trigger with modal safety confirmation (*"Are you sure you want to call emergency services?"*).
- 🔤 **Text Size Scaling**: Instant A−, A, A+ typography size adjustments persisted across sessions.
- 🌓 **High Contrast Mode**: Dark/high-contrast styling with thick borders, vivid accents, and clear distinction.
- ♿ **WCAG AAA Accessibility**: Semantic HTML5 elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`, `<button>`), visible focus indicators (`focus-visible:ring-4`), minimum 60px touch button targets, and high contrast icon+text buttons.
- 📱 **100% Responsive Design**: Optimized for mobile phones, tablets, and desktop displays with dedicated bottom navigation on mobile devices.
- 💾 **Local Storage Persistence**: Automatically recovers gracefully if local storage is cleared or corrupted.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [Vite 5](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v3](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Voice Recognition**: Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`)
- **Persistence**: `localStorage` (No backend required)

---

## 🚀 Quick Start & Development

### 1. Installation

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser (Google Chrome or Microsoft Edge recommended for voice features).

---

## 📦 Production Build

To compile a production-ready static web bundle:

```bash
npm run build
```

This generates a optimized, standalone static `dist/` directory ready for deployment to any static Web Host.

You can preview the production build locally with:
```bash
npm run preview
```

---

## 🌐 Deployment Instructions

EasyHelp is 100% static frontend with relative asset paths. It requires **no server-side Node.js environment**, **no database**, and **no environment variables**.

### Deploying to Vercel

1. Push your repository to GitHub / GitLab / Bitbucket.
2. Go to [Vercel Dashboard](https://vercel.com/dashboard) and click **Add New Project**.
3. Import your `EasyHelp` repository.
4. Framework Preset will automatically select **Vite**.
5. Keep default settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Click **Deploy**. Your app is now live!

### Deploying to Netlify

1. Log into your [Netlify Dashboard](https://app.netlify.com/).
2. Click **Add new site** > **Import an existing project**.
3. Select your repository host (e.g. GitHub).
4. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy EasyHelp**.

### Deploying to GitHub Pages

1. Ensure `vite.config.js` has `base: './'`.
2. Run `npm run build`.
3. Push the content of the `dist/` folder to the `gh-pages` branch or configure GitHub Actions for static Pages deployment.

---

## 🔒 Privacy & Security

- **100% Local**: All reminders, contacts, text size, and contrast preferences are stored exclusively on your device's browser `localStorage`.
- **Zero Data Collection**: No voice recordings, transcripts, or personal phone numbers leave your browser.
