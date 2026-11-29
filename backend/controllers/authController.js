import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';
import User from '../models/User.js';
import { createToken } from '../utils/token.js';

const publicUser = (user) => ({ id: user._id, name: user.name, email: user.email, role: user.role, bio: user.bio, avatarUrl: user.avatarUrl });
export async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });
  const { name, email, password } = req.body;
  if (await User.findOne({ email })) return res.status(409).json({ message: 'Email is already registered' });
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
  res.status(201).json({ token: createToken(user._id), user: publicUser(user) });
}
export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
  if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Invalid email or password' });
  res.json({ token: createToken(user._id), user: publicUser(user) });
}
export async function me(req, res) { res.json({ user: publicUser(req.user) }); }
export async function updateProfile(req, res) {
  const { name, bio, avatarUrl } = req.body;
  if (name !== undefined) req.user.name = String(name).trim().slice(0, 60);
  if (bio !== undefined) req.user.bio = String(bio).slice(0, 300);
  if (avatarUrl !== undefined) req.user.avatarUrl = String(avatarUrl).slice(0, 500);
  await req.user.save();
  res.json({ user: publicUser(req.user) });
}
