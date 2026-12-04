require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./User');

const app = express();

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

function createToken(user) {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
}

function publicUser(user) {
  const data = user.toObject();
  delete data.password;
  return { ...data, id: user._id.toString() };
}

app.get('/', (req, res) => {
  res.send('GLA Events Backend is Running');
});

app.post('/auth/register', async (req, res) => {
  try {
    const {
      name, roll, email, phone,
      course, year, sec, password, confirm
    } = req.body;

    if (![name, roll, email, phone, course,
          year, sec, password, confirm].every(
            v => typeof v === 'string' && v.trim()
          )) {
      return res.status(400).json({
        message: 'All fields are required'
      });
    }

    if (password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72 ||
        password !== confirm) {
      return res.status(400).json({
        message: 'Invalid password or password mismatch'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      $or: [
        { email: normalizedEmail },
        { roll: roll.trim() }
      ]
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Email or roll number already registered'
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      name,
      roll: roll.trim(),
      email: normalizedEmail,
      phone,
      course,
      year,
      sec,
      password: hashedPassword,
      role: 'student'
    });

    res.status(201).json({
      user: publicUser(user),
      token: createToken(user)
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Email or roll number already registered'
      });
    }

    res.status(500).json({
      message: 'Registration failed'
    });
  }
});

app.post('/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (typeof email !== 'string' ||
        typeof password !== 'string' ||
        Buffer.byteLength(password, 'utf8') > 72) {
      return res.status(400).json({
        message: 'Invalid credentials'
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    }).select('+password');

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({
        message: 'Wrong email or password'
      });
    }

    res.json({
      user: publicUser(user),
      token: createToken(user)
    });

  } catch (error) {
    res.status(500).json({
      message: 'Login failed'
    });
  }
});

async function start() {
  try {
    if (!process.env.JWT_SECRET || !process.env.MONGODB_URI) {
      throw new Error('Missing environment configuration');
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected Successfully');

    await User.init();

    const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

  } catch (error) {
    console.error('Backend startup failed:', error);
    process.exit(1);
  }
}

start();
