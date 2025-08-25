'use client';

import { useEffect, useState } from 'react';

export default function ItemsList({ admin = false }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      setLoading(true);
      const res = await fetch('/api/items');
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setItems(data.items || []);
    } catch (err) {
      setError(err.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    const onRefresh = () => load();
    window.addEventListener('items:refresh', onRefresh);
    return () => window.removeEventListener('items:refresh', onRefresh);
  }, []);

  async function remove(id) {
    const ok = confirm('Delete this item?');
    if (!ok) return;
    const res = await fetch('/api/items?id=' + id, { method: 'DELETE' });
    if (res.ok) load();
  }

  return (
    <section className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold">Items</h2>
        <button onClick={load} className="btn">Refresh</button>
      </div>
      {loading && <p>Loading…</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && items.length === 0 && <p className="text-slate-600">No items yet.</p>}
      <ul className="grid gap-3">
        {items.map(it => (
          <li key={it._id} className="border rounded-xl p-3 flex items-start justify-between">
            <div>
              <div className="font-medium">{it.title}</div>
              {it.desc && <div className="text-slate-600 text-sm">{it.desc}</div>}
            </div>
            {admin && (
              <button className="btn" onClick={() => remove(it._id)}>Delete</button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
