import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';

export const STATUSES = ['Applied', 'Assessment', 'Interview', 'Offer', 'Rejected'];

export default function App() {
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState({});
  const [filters, setFilters] = useState({ search: '', status: '', sort: '' });
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const [list, stats] = await Promise.all([api.list(filters), api.stats()]);
      setItems(list);
      setCounts(stats);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { load(); }, [load]);

  async function save(values) {
    if (editing) await api.update(editing._id, values);
    else await api.create(values);
    setEditing(null);
    await load();
  }

  async function remove(item) {
    if (!window.confirm(`Delete the ${item.company} application?`)) return;
    try {
      await api.remove(item._id);
      if (editing?._id === item._id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const setFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  return (
    <main>
      <h1>Job Tracker</h1>
      <ul className="stats">
        {STATUSES.map((s) => <li key={s}><strong>{counts[s] ?? 0}</strong> {s}</li>)}
      </ul>

      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save} onCancel={() => setEditing(null)} />

      <div className="row">
        <input name="search" aria-label="Search" placeholder="Search company or role" value={filters.search} onChange={setFilter} />
        <select name="status" aria-label="Filter by status" value={filters.status} onChange={setFilter}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select name="sort" aria-label="Sort applications" value={filters.sort} onChange={setFilter}>
          <option value="" disabled>Newest</option>
          <option value="deadline">Deadline</option>
        </select>
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      {loading ? <p>Loading…</p> : <ApplicationList items={items} onEdit={setEditing} onDelete={remove} />}
    </main>
  );
}
