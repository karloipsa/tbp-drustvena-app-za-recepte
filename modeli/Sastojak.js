import mongoose from 'mongoose';

const SastojakSchema = new mongoose.Schema({
  naziv: { type: String, unique: true, required: true }
});

SastojakSchema.index({ naziv: 'text' });

export default mongoose.models.Sastojak || mongoose.model('Sastojak', SastojakSchema);
