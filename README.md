<<<<<<< HEAD
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
=======
# URL Shortener

A simple URL shortener built with Next.js and PostgreSQL (Neon).

## Features

-  Shorten any URL with one click
-  Custom slugs - choose your own short code
-  Dashboard with click statistics
-  Copy short URLs to clipboard
-  Delete URLs you don't need
-  Slug validation (letters, numbers, hyphens, underscores only)

## Tech Stack

- **Frontend:** Next.js (React)
- **Database:** PostgreSQL (Neon)
- **Styling:** Inline CSS
1. Clone the repo:
   ```bash
   git clone https://github.com/YOUR_USERNAME/url-shortener.git
   cd url-shortener
2. Install dependencies:
npm install


3. Create .env.local:
DATABASE_URL=your_neon_connection_string


4. Create the database table (run in Neon SQL Editor):
CREATE TABLE urls (
  id SERIAL PRIMARY KEY,
  original_url TEXT NOT NULL,
  short_code TEXT UNIQUE NOT NULL,
  clicks INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);


5. Run the dev server:
npm run dev


6. Open http://localhost:3000
License
MIT



### Then run:
```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/sureshsharu31/url-shortener.git
git branch -M main
git push -u origin main
>>>>>>> a55851072d8a20d77253b7e2f9234593dae27b51
