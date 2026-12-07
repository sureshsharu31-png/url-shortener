"use client";

import { useState, FormEvent } from 'react';
import { shortenUrl } from './actions/shorten';
import QRCode from 'qrcode';
import { useTheme } from './useTheme';

export default function Home() {
  const { isDark, toggleTheme } = useTheme();
  const [url, setUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setShortUrl('');
    setQrCode('');
    setLoading(true);
    try {
      const result = await shortenUrl(url, customSlug);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      const fullShortUrl = `${window.location.origin}/${result.shortCode}`;
      setShortUrl(fullShortUrl);
      setQrCode(await QRCode.toDataURL(fullShortUrl, { width: 256, margin: 2 }));
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy to the clipboard.');
    }
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = qrCode;
    link.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: isDark ? 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)' : 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '2rem', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      color: isDark ? 'white' : '#333',
    }}>
      <button onClick={toggleTheme} style={{
        position: 'fixed', top: '1rem', right: '1rem',
        background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
        border: 'none', borderRadius: '50%', width: '48px', height: '48px',
        fontSize: '1.5rem', cursor: 'pointer', zIndex: 1000,
      }}>
        {isDark ? '☀️' : '🌙'}
      </button>

      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🔗 URL Shortener</h1>
      <p style={{ opacity: 0.7, marginBottom: '2rem' }}>Create short links in seconds</p>

      <div style={{
        background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.95)',
        borderRadius: '24px', padding: '2.5rem', maxWidth: '480px', width: '100%',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)',
      }}>
        <form onSubmit={handleSubmit}>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste your long URL here..."
            required
            style={{
              width: '100%', padding: '1rem', fontSize: '1rem', boxSizing: 'border-box',
              border: isDark ? '2px solid rgba(255,255,255,0.2)' : '2px solid #e0e0e0',
              borderRadius: '12px', outline: 'none', background: isDark ? 'rgba(255,255,255,0.05)' : 'white',
              color: 'inherit',
            }}
          />
          <input
            type="text"
            value={customSlug}
            onChange={(e) => setCustomSlug(e.target.value)}
            placeholder="Custom slug (optional)"
            style={{
              width: '100%', marginTop: '0.75rem', padding: '1rem', fontSize: '1rem', boxSizing: 'border-box',
              border: isDark ? '2px solid rgba(255,255,255,0.2)' : '2px solid #e0e0e0',
              borderRadius: '12px', outline: 'none', background: isDark ? 'rgba(255,255,255,0.05)' : 'white',
              color: 'inherit',
            }}
          />
          <button type="submit" disabled={loading} style={{
            width: '100%', marginTop: '1rem', padding: '1rem', fontSize: '1rem',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white', border: 'none', borderRadius: '12px',
            cursor: loading ? 'not-allowed' : 'pointer', fontWeight: 'bold',
          }}>
            {loading ? '⏳ Shortening...' : '✨ Shorten URL'}
          </button>
        </form>

        {error && (
          <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(231,76,60,0.2)', borderRadius: '12px', color: '#e74c3c' }}>
            {error}
          </div>
        )}

        {shortUrl && (
          <div style={{ marginTop: '1.5rem', padding: '1.5rem', background: isDark ? 'rgba(255,255,255,0.05)' : '#f8f9fa', borderRadius: '16px', textAlign: 'center' }}>
            <p style={{ opacity: 0.7, marginBottom: '0.5rem' }}>Your short URL:</p>
            <a href={shortUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#667eea', fontSize: '1.1rem', fontWeight: 'bold' }}>
              {shortUrl}
            </a>

            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button onClick={copyToClipboard} style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer',
              }}>
                {copied ? '✓ Copied!' : '📋 Copy'}
              </button>
              <button onClick={downloadQR} style={{
                background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
                color: 'inherit', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '8px', cursor: 'pointer',
              }}>
                📥 Download QR
              </button>
            </div>

            {qrCode && (
              <img src={qrCode} alt="QR Code" style={{ width: '200px', height: '200px', marginTop: '1rem', borderRadius: '12px' }} />
            )}
          </div>
        )}
      </div>

      {/* A plain link, so the browser shows the dashboard login prompt only on click. */}
      <a href="/dashboard" style={{ marginTop: '2rem', color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.6)', textDecoration: 'none' }}>
        📊 View Dashboard →
      </a>
    </div>
  );
}
