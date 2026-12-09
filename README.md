# Md Asif Hasan Zahid — Portfolio Website

Professional portfolio website for **Md Asif Hasan Zahid**, AI Evaluation & Data Annotation Specialist, pre-configured for automatic static hosting on GitHub Pages at **`https://asifhasanzahid.github.io`**.

## Publish to Your GitHub Profile (`asifhasanzahid`)

1. Sign in to GitHub (`https://github.com/asifhasanzahid`) and create a new **public** repository named **`asifhasanzahid.github.io`**.
2. Push this project to the `main` branch (or use the AI Studio **Save to GitHub** / **Download** option):
   ```bash
   git init
   git add .
   git commit -m "Publish portfolio website"
   git branch -M main
   git remote add origin https://github.com/asifhasanzahid/asifhasanzahid.github.io.git
   git push -u origin main
   ```
3. Open **Settings → Pages** in that repository and set **Source** to **GitHub Actions**.
4. After the included `.github/workflows/deploy.yml` workflow finishes (~1 minute), your portfolio will be live at:
   **https://asifhasanzahid.github.io**

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
