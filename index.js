const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors({
  // Add your Render backend URL here once it is deployed
  origin: ["http://localhost:5173", 
    "https://netflix-frontend-one-delta.vercel.app",
    "https://netflix-frontend-q57jro2yf-abisha-ss-projects.vercel.app"],
  methods: ["GET", "POST"],
  credentials: true
}));
app.use(express.json());

// Mock Data (Static Authentication)
const MOCK_USER = {
  email: "user@example.com",
  password: "password123"
};

// Routes
app.get('/', (req, res) => {
  res.status(200).send("Netflix Clone Backend is running on Render.");
});

// Login API Logic
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // 1. Validation: Check for empty fields
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: "Please fill in all fields." 
    });
  }

  // 2. Authentication: Check against Mock Data
  if (email === MOCK_USER.email && password === MOCK_USER.password) {
    return res.status(200).json({ 
      success: true, 
      message: "Success! Redirecting...",
      user: { email: MOCK_USER.email }
    });
  } else {
    return res.status(401).json({ 
      success: false, 
      message: "Incorrect email or password." 
    });
  }
});

// START SERVER (Crucial for Render)
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is active on port ${PORT}`);
});