# NexaFlow AI — Agency Portfolio

A static, mobile-responsive agency portfolio site built with Tailwind CSS, custom dark bento styling, and a single `config.js` file for instant customization.

## 1. Preview Locally

Serve the folder with Python's built-in HTTP server:

```powershell
cd D:\Prograamming\agency-portfolio
python -m http.server 5500
```

Then open [http://localhost:5500](http://localhost:5500) in your browser.

> **Tip:** If you want the **Try Live Demo** button to connect to your local WhatsApp AI Booker `/chat` demo, make sure that backend is running at `http://localhost:8000/chat` (or update `liveDemoUrl` in `config.js`).

## 2. Customize in `config.js`

Open `config.js` and edit `window.AGENCY_CONFIG` to update your agency details across the entire site:

```js
window.AGENCY_CONFIG = {
  agencyName: "NexaFlow AI",
  tagline: "Custom AI Systems That Book Leads & Eliminate Manual Work",
  email: "hello@nexaflowai.in",
  phone: "+91 90000 00000",
  whatsappDigits: "919000000000", // Country code + number, digits only (used for wa.me links)
  calLink: "https://cal.com/ra-bruhh-aios7z/30min",
  liveDemoUrl: "http://localhost:8000/chat",
  location: "India",
};
```

No build step is required—refresh the browser to see your changes.

## 3. Deploy for Free (1 Minute)

Because this is a pure static site (`index.html`, `styles.css`, `config.js`, `app.js`), you can deploy it directly with zero build configuration:

- **Vercel:**
  ```powershell
  npx vercel --prod
  ```
  (Accept the default static settings when prompted.)

- **Netlify:**
  Drag and drop the `D:\Prograamming\agency-portfolio` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or run:
  ```powershell
  npx netlify-cli deploy --prod --dir=.
  ```

- **GitHub Pages:**
  1. Push this folder to a GitHub repository.
  2. Go to **Settings → Pages**.
  3. Under **Build and deployment**, select **Deploy from a branch** (`main` / `/ (root)`) and click **Save**.
