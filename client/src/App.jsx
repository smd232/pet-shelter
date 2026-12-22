import { useEffect, useState } from 'react';
import { api } from './api';
import PetForm from './components/PetForm';
import PetCard from './components/PetCard';

export default function App() {
  const [pets, setPets] = useState([]);
  const [stats, setStats] = useState({ total: 0, available: 0, adopted: 0 });
  const [species, setSpecies] = useState('All');
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    try {
      setError('');
      const query = species === 'All' ? '' : `?species=${species}`;
      setPets(await api(query));
      setStats(await api('/stats'));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, [species]);

  async function save(data) {
    if (editing) await api(`/${editing.id}`, 'PATCH', data);
    else await api('', 'POST', data);
    setEditing(null);
    await load();
  }

  async function act(path, method, body) {
    try {
      await api(path, method, body);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const remove = (pet) => {
    if (window.confirm('Are you sure?')) act(`/${pet.id}`, 'DELETE');
  };

  return (
    <main>
      <h1>Pet Shelter</h1>
      <p>Total: {stats.total} | Available: {stats.available} | Adopted: {stats.adopted}</p>

      <PetForm key={editing?.id || 'new'} pet={editing} onSave={save} onCancel={() => setEditing(null)} />

      {['All', 'Cat', 'Dog', 'Rabbit', 'Bird'].map((s) => (
        <button key={s} className={s === species ? 'active' : ''} onClick={() => setSpecies(s)}>{s}</button>
      ))}

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && pets.length === 0 && <p>No pets found</p>}

      <div className="grid">
        {pets.map((pet) => (
          <PetCard key={pet.id} pet={pet} onEdit={setEditing} onDelete={remove}
            onAdopt={(p) => act(`/${p.id}`, 'PATCH', { status: 'Adopted' })} />
        ))}
      </div>
    </main>
  );
}