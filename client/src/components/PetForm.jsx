import { useState } from 'react';

const empty = { name: '', species: 'Cat', age: '', arrivalDate: '', notes: '' };

export default function PetForm({ pet, onSave, onCancel }) {
  const [form, setForm] = useState(
    pet ? { ...empty, ...pet, age: pet.age ?? '', arrivalDate: pet.arrivalDate ?? '' } : empty
  );
  const [error, setError] = useState('');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const { name, species, age, arrivalDate, notes } = form;
    const today = new Date().toLocaleDateString('en-CA');
    if (!name.trim()) return setError('Name is required');
    if (age !== '' && (!Number.isInteger(Number(age)) || age < 0 || age > 30))
      return setError('Age must be a whole number from 0 to 30');
    if (arrivalDate > today) return setError('Arrival date cannot be in the future');

    try {
      await onSave({
        name, species, notes,
        age: age === '' ? null : Number(age),
        arrivalDate: arrivalDate || null,
      });
      setForm(empty);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <h2>{pet ? 'Edit pet' : 'Add pet'}</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={change} />
      <select name="species" value={form.species} onChange={change}>
        {['Cat', 'Dog', 'Rabbit', 'Bird'].map((s) => <option key={s}>{s}</option>)}
      </select>
      <input name="age" type="number" placeholder="Age" value={form.age} onChange={change} />
      <input name="arrivalDate" type="date" value={form.arrivalDate} onChange={change} />
      <input name="notes" placeholder="Notes" value={form.notes} onChange={change} />
      <button>{pet ? 'Save' : 'Add'}</button>
      {pet && <button type="button" onClick={onCancel}>Cancel</button>}
      {error && <p className="error">{error}</p>}
    </form>
  );
}