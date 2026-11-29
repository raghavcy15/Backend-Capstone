import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
if (!process.env.MONGO_URI || !process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
  console.error('Set MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env'); process.exit(1);
}
await mongoose.connect(process.env.MONGO_URI);
const email = process.env.ADMIN_EMAIL.toLowerCase();
const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12);
await User.findOneAndUpdate({ email }, { name: process.env.ADMIN_NAME || 'RecipeHub Admin', email, password, role: 'admin' }, { upsert: true, new: true, setDefaultsOnInsert: true });
console.log(`Admin account ready: ${email}`);
await mongoose.disconnect();
