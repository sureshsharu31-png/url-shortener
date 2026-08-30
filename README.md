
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
