# CampusFind — College Lost and Found Portal

Lost and found portal for Jawaharlal Nehru New College of Engineering, Shivamogga.

## Run it in VS Code or IntelliJ IDEA

1. Install [Node.js](https://nodejs.org) (version 20 or newer).
2. Open this folder in VS Code (File → Open Folder) or IntelliJ IDEA (File → Open).
3. Open the built-in terminal and run:

   ```
   npm install
   npm run dev
   ```

4. Open the address shown in the terminal (for example http://localhost:8080) in your browser.

## Where things are

- `src/routes/` — the pages: Home (`index.tsx`), Upload Found Item (`upload.tsx`), Found Items (`items.tsx`), About (`about.tsx`)
- `src/components/` — header, footer, item card, WhatsApp sharing panel
- `src/data/students.ts` — sample student contacts (replace with real ones)
- `src/data/sampleItems.ts` — sample found items
- `src/lib/items.ts` — saving items in LocalStorage and building WhatsApp links
- `src/styles/campusfind.css` — all the CSS
