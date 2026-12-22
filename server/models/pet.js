const mongoose = require('mongoose');

const petSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    species: { type: String, required: true, enum: ['Cat', 'Dog', 'Rabbit', 'Bird'] },
    age: { type: Number, min: 0, max: 30 },
    arrivalDate: { type: String }, // YYYY-MM-DD
    status: { type: String, enum: ['Available', 'Adopted'], default: 'Available' },
    notes: { type: String, default: '' },
  },
  { timestamps: true } // adds createdAt automatically
);

petSchema.set('toJSON', {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => { delete ret._id; },
});

module.exports = mongoose.model('Pet', petSchema);