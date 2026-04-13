const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
require('dotenv').config();
const cors = require('cors');
const path = require('path');
const Review = require('./models/review');

const app = express();

// ✅ Use environment port or default to 3000
const PORT = process.env.PORT || 3000;

// ✅ CORS: Allow your Vercel frontend
app.use(cors({
  origin: 'https://3d-car-website.vercel.app/',
  methods: ['GET', 'POST'],
  credentials: true
}));

// Middleware
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// ✅ MongoDB connection (using .env MONGO_URL_DATA)
// If the env var is missing (common in local demo runs), skip DB so the UI still works.
const MONGO_URL = process.env.MONGO_URL_DATA;
if (typeof MONGO_URL === 'string' && MONGO_URL.trim().length > 0) {
  mongoose.connect(MONGO_URL)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ MongoDB connection error:', err));
} else {
  console.warn('⚠️  MONGO_URL_DATA not set — running without MongoDB.');
}

// ✅ POST review
app.post('/reviews', async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const review = new Review({ rating, comment });
    console.log(review);
    
    await review.save();
    res.status(201).json({ message: 'Review saved', review });
  } catch (error) {
    res.status(500).json({ message: 'Error saving review', error });
  }
});

// ✅ GET all reviews
app.get('/reviews', async (req, res) => {
  try {
    const reviews = await Review.find();
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching reviews', err });
  }
});

// ✅ Car registration schema
const carSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  email: String,
  phone: String,
  car_name: String,
  car_model: String,
  reg_date: String,
  address: String
});

const Car = mongoose.model('Car', carSchema);

// ✅ POST car registration
app.post('/api/register', async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.status(201).json({ message: 'Car registered successfully!' });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`🚗 Server running at http://localhost:${PORT}`);
});
