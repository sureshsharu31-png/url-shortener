"use client";

import { useState, useEffect } from 'react';
import { getUrls, type UrlRow } from '../actions/getUrls';
import { deleteUrl } from '../actions/deleteUrl';
import Link from 'next/link';
import { useTheme } from '../useTheme';

export default function Dashboard() {
  const { isDark, toggleTheme } = useTheme();
  const [urls, setUrls] = useState<UrlRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getUrls()
      .then(setUrls)
      .catch(() => setError('Could not load links. Please refresh.'))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this URL?')) return;
    try {
      await deleteUrl(id);
      setUrls((current) => current.filter((u) => u.id !== id));
      setError('');
    } catch {
      setError('Could not delete the link.');
    }
  };

  const copyToClipboard = async (shortCode: string) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/${shortCode}`);
      alert('Copied!');
    } catch {
      setError('Could not copy to the clipboard.');
    }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1a1a2e', color: 'white', fontSize: '1.5rem' }}>
      Loading...
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: isDark ? 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)' : 'linear-gradient(135deg, #f5f7fa, #c3cfe2)',
      padding: '2rem',
      fontFamily: 'sans-serif',
      color: isDark ? 'white' : '#333'
    }}>
      <button onClick={toggleTheme} style={{
        position: 'fixed', top: '1rem', right: '1rem',
        background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
        border: 'none', borderRadius: '50%', width: '48px', height: '48px',
        fontSize: '1.5rem', cursor: 'pointer'
      }}>
        {isDark ? '☀️' : '🌙'}
      </button>

      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', margin: 0 }}>📊 Dashboard</h1>
          <Link href="/" style={{
            background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
            padding: '0.75rem 1.5rem', borderRadius: '8px', color: isDark ? 'white' : '#333',
            textDecoration: 'none'
          }}>+ New Short URL</Link>
        </div>

        {error && <p style={{ color: '#e74c3c' }}>{error}</p>}

        {urls.length === 0 ? (
          <div style={{
            background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            padding: '3rem', borderRadius: '16px', textAlign: 'center'
          }}>
            <p style={{ fontSize: '1.2rem' }}>📭 No URLs yet. Shorten one!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1rem' }}>
            {urls.map(url => (
              <div key={url.id} style={{
                background: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                padding: '1.5rem', borderRadius: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <p style={{ margin: '0 0 0.5rem 0' }}>
                      <strong>Short URL:</strong> 
                      <span style={{ color: '#667eea' }}>/{url.short_code}</span>
                    </p>
                    <p style={{ margin: 0, color: isDark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)', wordBreak: 'break-all' }}>
                      {url.original_url}
                    </p>
                    <p style={{ margin: '0.5rem 0 0' }}>
                      <strong>Clicks:</strong> {url.clicks}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => copyToClipboard(url.short_code)} style={{
                      background: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.1)',
                      border: 'none', padding: '0.5rem 1rem', borderRadius: '8px',
                      cursor: 'pointer', color: 'inherit'
                    }}>📋 Copy</button>
                    <button onClick={() => handleDelete(url.id)} style={{
                      background: 'rgba(231,76,60,0.8)', border: 'none',
                      padding: '0.5rem 1rem', borderRadius: '8px', cursor: 'pointer', color: 'white'
                    }}>🗑️ Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
