# FouraEthiopia – Next.js + MongoDB (Vercel Ready)

A clean starter you can push to **GitHub** and deploy to **Vercel** in minutes. Includes:
- Next.js (App Router) with Tailwind CSS
- Serverless API routes using the official MongoDB Node.js driver
- Simple CRUD demo (add/list/delete items)
- `.env.example` for easy Vercel setup

## 1) Local Setup (optional)
```bash
npm install
cp .env.example .env.local
# Edit .env.local with your MongoDB connection string + db name
npm run dev
```

## 2) Deploy on Vercel (GitHub flow)
1. Create a new **GitHub** repo and push this project.
2. In **Vercel → New Project**, import your repo.
3. Add environment variables:
  MONGODB_URI=mongodb+srv://3Habte69:Habte3900@cluster0.olwdslj.mongodb.net/foura_ethio_db?retryWrites=true&w=majority&appName=Cluster0
MONGODB_DB=foura_ethio_db
MONGODB_COLLECTION=items
4. Click **Deploy**. That's it ✅

> No framework config needed—Vercel auto-detects Next.js.

## MongoDB Notes
- Recommended: **MongoDB Atlas** free tier.
- Network Access: allow your Vercel IPs or set to `0.0.0.0/0` (dev only).
- If you see `MongoNetworkError`, double-check credentials and IP allowlist.

## Project Structure
```
app/
  api/
    items/route.js      # CRUD API (GET/POST/DELETE)
    ping/route.js       # Health check
  about/page.js
  dashboard/page.js
  layout.js
  page.js
components/
  ItemsList.jsx
  NewItemForm.jsx
lib/
  mongo.js              # Cached Mongo client (server-side)
app/globals.css         # Tailwind styles
.env.example
```

## Commands
- `npm run dev` – start dev server
- `npm run build` – production build
- `npm start` – run production server locally

## License
MIT
