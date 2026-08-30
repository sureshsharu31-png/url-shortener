// @ts-nocheck
"use client";

import { useState, FormEvent } from 'react';
import { shortern } from '../action/shortern';

export default function Home() {
  const [url, setUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const shortCode = await shortenUrl(url, customSlug);
      setShortUrl(`${window.location.origin}/${shortCode}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your URL here"
          required
          style={{ width: '100%', padding: '0.75rem', fontSize: '1rem', boxSizing: 'border-box' }}
        />
        <input
          type="text"
          value={customSlug}
          onChange={(e) => setCustomSlug(e.target.value)}
          placeholder="Custom slug (optional)"
          style={{ width: '100%', padding: '0.75rem', fontSize: '1rem', marginTop: '0.5rem', boxSizing: 'border-box' }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{ marginTop: '1rem', padding: '0.75rem 1.5rem', fontSize: '1rem' }}
        >
          {loading ? 'Shortening...' : 'Shorten'}
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: '1rem' }}>{error}</p>}

      {shortUrl && (
        <div style={{ marginTop: '1.5rem' }}>
          <p>Your short URL:</p>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer">
            {shortUrl}
          </a>
        </div>
      )}
    </main>
  );
}

