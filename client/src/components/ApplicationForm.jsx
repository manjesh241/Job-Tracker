import { useState } from 'react';
import { STATUSES } from '../App.jsx';

const empty = { company: '', role: '', status: 'Applied', deadline: '', notes: '' };

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const [values, setValues] = useState(
    initial ? { ...empty, ...initial, deadline: initial.deadline?.slice(0, 10) ?? '' } : empty
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    if (!values.company.trim() || !values.role.trim()) return setError('Enter a company and a role.');
    setSaving(true);
    setError('');
    try {
      await onSave({ ...values, deadline: values.deadline || null });
      if (!initial) setValues(empty);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit}>
      <h2>{initial ? 'Edit application' : 'Add application'}</h2>
      <label>Company<input name="company" maxLength="100" value={values.company} onChange={change} /></label>
      <label>Role<input name="role" maxLength="100" value={values.role} onChange={change} /></label>
      <label>Status
        <select name="status" value={values.status} onChange={change}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>Deadline<input type="date" name="deadline" value={values.deadline} onChange={change} /></label>
      <label>Notes<textarea name="notes" maxLength="1000" value={values.notes} onChange={change} /></label>
      {error && <p className="error" role="alert">{error}</p>}
      <div className="row">
        <button disabled={saving}>{initial ? 'Save changes' : 'Add application'}</button>
        {initial && <button type="button" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
