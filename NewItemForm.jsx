'use client';

import { useState } from 'react';

export default function NewItemForm() {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [ok, setOk] = useState(false);

  async function createItem(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOk(false);
    try {
      const res = await fetch('/api/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, desc })
      });
      if (!res.ok) throw new Error(await res.text());
      setOk(true);
      setTitle('');
      setDesc('');
      window.dispatchEvent(new Event('items:refresh'));
    } catch (err) {
      setError(err.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={createItem} className="card">
      <h2 className="text-lg font-semibold mb-3">Add Item</h2>
      <div className="grid gap-3">
        <label className="label">Title</label>
        <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g., Scholarship tips" required />
        <label className="label">Description</label>
        <textarea className="input min-h-[90px]" value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Short note..." />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button className="btn btn-primary" disabled={loading}>{loading ? 'Saving...' : 'Create'}</button>
        {ok && <span className="text-green-600 text-sm">Saved ✓</span>}
        {error && <span className="text-red-600 text-sm">{error}</span>}
      </div>
    </form>
  );
}
