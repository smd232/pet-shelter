const icons = { Cat: '🐱', Dog: '🐶', Rabbit: '🐰', Bird: '🐦' };
export default function PetCard({ pet, onEdit, onDelete, onAdopt }) {
  return (
    <div className={pet.status === 'Adopted' ? 'card adopted' : 'card'}>
      <h3>{icons[pet.species]} {pet.name}</h3>
      <p>{pet.species}, age: {pet.age ?? 'unknown'}</p>
      <p>Arrived: {pet.arrivalDate || 'unknown'}</p>
      <p><b>{pet.status}</b></p>
      {pet.status === 'Available' && <button onClick={() => onAdopt(pet)}>Adopt</button>}
      <button onClick={() => onEdit(pet)}>Edit</button>
      <button onClick={() => onDelete(pet)}>Delete</button>
    </div>
  );
}