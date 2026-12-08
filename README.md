# AFT Store Engine (V1 — Static Storefront Generator + WhatsApp COD)

A lightweight, zero-database e-commerce engine built for fast client onboarding and free static hosting on GitHub + Cloudflare Pages.

## Folder Structure
```text
aft-store-engine-v1/
├── builder/          # Your visual Store Studio (configure brand, languages, products & export ZIP)
│   ├── index.html
│   ├── builder.css
│   └── builder.js
└── template/         # Clean 4-file static storefront exported for every client
    ├── index.html
    ├── style.css
    ├── store.js
    └── store.json
```

## How to Use
1. **Open the Builder Studio:** Open `builder/index.html` using VS Code **Live Server** (or host the `aft-store-engine-v1` folder privately on Cloudflare Pages / GitHub).
2. **Configure a Client Store:**
   - Enter the client's **Store Name**, **WhatsApp Number** (e.g., `2126...`), **Language** (`Français`, `العربية` with automatic RTL, `English`, `Español`, or any custom language), **Colors**, and **Image URLs**.
   - Add their products in the **2. Products** tab.
3. **Export & Deploy in 2 Minutes:**
   - Click **Export Client Website (.ZIP)** in the top right.
   - Unzip the 4 files (`index.html`, `style.css`, `store.js`, `store.json`), push to a GitHub repo, and connect to **Cloudflare Pages** (`clientname.pages.dev`).
4. **Re-Editing a Client Later:**
   - Click **Import store.json** in the Builder Studio to load any client's `store.json`, make edits, and export an updated `store.json`.
