# ✦ Nova Hosting (v5.0 Pro)
> **World-Class 3D Cloud Deployment & Edge Hosting Platform**  
> Powered by Prime Host Engine · Built for [ultimatevoltra/Nova-Hosting](https://github.com/ultimatevoltra/Nova-Hosting)

---

## ✨ Features

- **🌐 Interactive 3D Particle Constellation Engine**:
  - Full-screen real-time HTML5 3D canvas physics with camera tilt responding dynamically to cursor movement.
  - Cyberpunk depth, connection lines, particle node pulses, and ambient warp effect.

- **🎨 Multi-Theme Cyberpunk Glassmorphism**:
  - 5 switchable visual themes:
    - ⚡ **Cyber Neon** (Cyan & Purple electric glow)
    - 🟣 **Hyper Purple** (Deep synthwave violet)
    - 🟢 **Emerald Matrix** (Terminal matrix green)
    - 🔥 **Solar Flare** (High-energy amber & magma orange)
    - ☀️ **Light Mode** (Crisp executive paper theme)

- **📱 Interactive Device Simulator & 3D Tilt View**:
  - Live responsive viewport frame switcher:
    - 🖥️ **Desktop** (1280px)
    - 💻 **Laptop** (1024px)
    - 📱 **Tablet** (768px)
    - 📲 **Mobile** (390px iPhone viewport)
  - 3D perspective tilt toggle for mockups and presentations.

- **🔊 Web Audio API Synthesizer**:
  - Built-in dynamic sound effects for UI clicks, deployment pulses, theme switches, and action confirmations without external audio assets.

- **🚀 Smart Naming & Resilient Deployment Engine**:
  - Automatic collision resolution: if Vercel or provider reports a project name taken or unavailable, automatically appends `-prime-host` at the end and retries seamlessly.
  - Full project lifecycle: Instant Rename (`/api/sites/rename`), Safe Deletion (`/api/sites/delete`), Redeploy, and Source ZIP export.
  - Complete offline preview support: view static sites locally without requiring public domain configuration.

---

## 📂 Project Structure

```
Nova-Hosting/
├── index.html        # High-performance SPA with 3D canvas and glassmorphic UI
├── style.css         # Modern CSS tokens, responsive device frames, animations
├── app.js            # 3D canvas engine, audio synth, themes, API integration
├── vercel.json       # 1-click Vercel deployment configuration
├── netlify.toml      # 1-click Netlify deployment configuration
├── package.json      # Node scripts and project metadata
└── README.md         # Documentation
```

---

## 🚀 Quick Start / Deployment

### 1. Static Preview / Local Run
```bash
# Using Python
python3 -m http.server 3000

# Or using Node
npx serve -l 3000 .
```
Open `http://localhost:3000` in any browser.

### 2. Deploy to Vercel
```bash
vercel deploy --prod
```

### 3. Deploy to Netlify
```bash
netlify deploy --prod --dir=.
```

### 4. Git Push to GitHub
```bash
git remote add origin https://github.com/ultimatevoltra/Nova-Hosting.git
git branch -M main
git push -u origin main
```

---

## 🔗 Backend Integration
This frontend connects seamlessly with the **Prime Host Python Backend & Telegram Bot** (`prime-deploy-v5.0`):
- `/api/login` — Authentication with Telegram ID
- `/api/sites` — List hosted websites
- `/api/sites/rename` — Instant project renaming
- `/api/sites/delete` — Safe project deletion with local & remote cleanup
- `/api/upload` — Direct drag-and-drop ZIP or single HTML upload
- `/api/preview/<id>` — Sandboxed local site preview
