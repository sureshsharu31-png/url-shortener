// @ts-nocheck
"use client";

import { useEffect, useState } from 'react';
import { getUrls } from '../action/getUrls';
import { deleteUrl } from '../action/deleteUrl';

export default function Dashboard() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const data = await getUrls();
      setUrls(data || []);
      setLoading(false);
    }
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this URL?')) return;
    await deleteUrl(id);
    setUrls(urls.filter((u) => u.id !== id));
  };

  const copyToClipboard = (shortCode) => {
    navigator.clipboard.writeText(`${window.location.origin}/${shortCode}`);
    alert('Copied!');
  };

  if (loading) return <p style={{ padding: '2rem' }}>Loading...</p>;

  return (
    <main style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Dashboard</h1>
      {urls.length === 0 ? (
        <p>No URLs yet. <a href="/">Shorten one!</a></p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid #ccc', textAlign: 'left' }}>
              <th style={{ padding: '0.5rem' }}>Short Code</th>
              <th style={{ padding: '0.5rem' }}>Original URL</th>
              <th style={{ padding: '0.5rem' }}>Clicks</th>
              <th style={{ padding: '0.5rem' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {urls.map((url) => (
              <tr key={url.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '0.5rem' }}>{url.short_code}</td>
                <td style={{ padding: '0.5rem', maxWidth: '250px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {url.original_url}
                </td>
                <td style={{ padding: '0.5rem', fontWeight: 'bold' }}>{url.clicks}</td>
                <td style={{ padding: '0.5rem' }}>
                  <button onClick={() => copyToClipboard(url.short_code)} style={{ marginRight: '0.5rem' }}>
                    Copy
                  </button>
                  <button onClick={() => handleDelete(url.id)} style={{ color: 'red' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
}
