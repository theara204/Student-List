const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    course: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

studentSchema.index({ email:  1 }, { unique: true });

module.exports = mongoose.model('Student', studentSchema);
