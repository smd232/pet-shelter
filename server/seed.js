require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./db');
const Pet = require('./models/Pet');

async function seed() {
  await connectDB();
  await Pet.deleteMany({}); // clears old pets
  await Pet.insertMany([
    { name: 'Mishu', species: 'Cat', age: 2, arrivalDate: '2026-09-12', notes: 'Loves fish' },
    { name: 'Tommy', species: 'Dog', age: 4, arrivalDate: '2026-08-01', status: 'Adopted', notes: 'Very loyal' },
    { name: 'Coco', species: 'Rabbit', age: 1, arrivalDate: '2026-10-02' },
    { name: 'Mitthu', species: 'Bird', age: 3, arrivalDate: '2026-07-20', notes: 'Talks a lot' },
  ]);
  console.log('4 pets added');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err.message);
  process.exit(1);
});