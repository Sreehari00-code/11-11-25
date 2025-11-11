// index.js
require('dotenv').config();
const express     = require('express');
const cors        = require('cors');
const helmet      = require('helmet');
const morgan      = require('morgan');
const path        = require('path');

const connectDB    = require('./Connection/dbconnection');
const loginRouter  = require('./Routes/Loginroute');
const signuprouter = require('./Routes/Signuproute');
const userRoute    = require('./Routes/userRoute');
// events route (create this file as shown earlier)
const eventsRouter = require('./Routes/events');

const app = express();

// Connect to MongoDB
connectDB();

// Global Middleware
app.use(helmet());
app.use(morgan('dev'));
app.use(
  cors({
    origin: process.env.CLIENT_URL || '*',
    methods: ['GET','POST','PUT','DELETE','OPTIONS'],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ✅ Serve uploaded files statically from the "uploads" folder
// Example: backend/uploads/events/myimage.jpg will be available at:
// http://localhost:8000/uploads/events/myimage.jpg
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/login', loginRouter);
app.use('/api', userRoute);
app.use('/api/signup', signuprouter);

// Events route (for creating events / uploading images)
app.use('/api/events', eventsRouter);

// Health Check
app.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', message: '🎉 Backend is up and running!' });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint not found' });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(err.status || 500)
    .json({ success: false, message: err.message || 'Internal Server Error' });
});

// Start Server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
