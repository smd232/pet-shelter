const SPECIES = ['Cat', 'Dog', 'Rabbit', 'Bird'];
const STATUS = ['Available', 'Adopted'];

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !isNaN(date) && date.toISOString().startsWith(value);
}

function validate(body = {}, isPatch = false) {
  const data = {};
  const { name, species, age, arrivalDate, status, notes } = body;

  if (!isPatch || name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) return { error: 'Name is required' };
    data.name = name.trim();
  }
  if (!isPatch || species !== undefined) {
    if (!SPECIES.includes(species)) return { error: 'Species must be Cat, Dog, Rabbit or Bird' };
    data.species = species;
  }
  if (age !== undefined) {
    if (age !== null && (!Number.isInteger(age) || age < 0 || age > 30))
      return { error: 'Age must be a whole number from 0 to 30' };
    data.age = age;
  }
  if (arrivalDate !== undefined) {
    if (arrivalDate !== null) {
      if (!validDate(arrivalDate)) return { error: 'Arrival date must be YYYY-MM-DD' };
      // today's date in Pakistan (UTC+5)
      const today = new Date(Date.now() + 5 * 3600 * 1000).toISOString().slice(0, 10);
      if (arrivalDate > today) return { error: 'Arrival date cannot be in the future' };
    }
    data.arrivalDate = arrivalDate;
  }
  if (status !== undefined) {
    if (!STATUS.includes(status)) return { error: 'Status must be Available or Adopted' };
    data.status = status;
  }
  if (notes !== undefined) {
    if (typeof notes !== 'string') return { error: 'Notes must be text' };
    data.notes = notes;
  }
  if (isPatch && Object.keys(data).length === 0) return { error: 'Nothing to update' };

  return { data };
}

module.exports = validate;