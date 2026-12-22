const router = require('express').Router();
const Pet = require('../models/Pet');
const validate = require('../validate');

const notFound = (res) => res.status(404).json({ message: 'Pet not found' });

router.get('/', async (req, res) => {
  const filter = {};
  if (req.query.species) filter.species = String(req.query.species);
  if (req.query.status) filter.status = String(req.query.status);
  res.json(await Pet.find(filter).sort({ createdAt: -1 }));
});

// must be above /:id
router.get('/stats', async (req, res) => {
  const total = await Pet.countDocuments();
  const adopted = await Pet.countDocuments({ status: 'Adopted' });
  res.json({ total, available: total - adopted, adopted });
});

router.post('/', async (req, res) => {
  const { error, data } = validate(req.body);
  if (error) return res.status(400).json({ message: error });
  res.status(201).json(await Pet.create(data));
});

// reject badly formed ids
router.param('id', (req, res, next, id) => {
  if (!/^[a-f\d]{24}$/i.test(id)) return notFound(res);
  next();
});

router.get('/:id', async (req, res) => {
  const pet = await Pet.findById(req.params.id);
  if (!pet) return notFound(res);
  res.json(pet);
});

router.patch('/:id', async (req, res) => {
  const { error, data } = validate(req.body, true);
  if (error) return res.status(400).json({ message: error });
  const pet = await Pet.findByIdAndUpdate(req.params.id, data, { returnDocument: 'after' });
  if (!pet) return notFound(res);
  res.json(pet);
});

router.delete('/:id', async (req, res) => {
  const pet = await Pet.findByIdAndDelete(req.params.id);
  if (!pet) return notFound(res);
  res.json({ message: 'Pet deleted' });
});

module.exports = router;