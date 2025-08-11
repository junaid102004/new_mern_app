import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import session from 'express-session'; // For handling sessions
import passport from 'passport'; // Passport for authentication
import http from 'http';
import { Server } from 'socket.io'; // Corrected import for Server
import cors from 'cors';
import QRCode from 'qrcode'; // QR Code generation

// Routes
import connectDB from './db.js';
import userRouter from './routes/userRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import productsRoutes from './routes/productsRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import orderRoutes from './routes/ordersRoutes.js';
import stripeRoutes from './routes/stripeRoutes.js';
import { setIo } from './socket.js';  // Import setIo to set the io instance
// Load environment variables
dotenv.config();

// Initialize app
const app = express();

// Database Connection
connectDB();
const server = http.createServer(app);
import cron from 'node-cron';
import axios from 'axios';
import fs from 'fs';

// Create HTTP server for Socket.IO
const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173', // Frontend URL
    methods: ['GET', 'POST'],
  },
});

setIo(io); // Now set the io instance globally

const logQuote = async (req,res) => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts/1');
    console.log(response.data);
    
    const quote = `${new Date().toISOString()} - "${res.data.content}" — ${res.data.author}\n`;

    fs.appendFileSync('quotes.txt', quote);
    console.log('✅ Quote saved:', quote.trim());
  } catch (err) {
    console.error('❌ Error fetching quote:', err.message);
  }
};

// Cron: every minute for demo. Change to '0 9 * * *' for 9 AM daily
// cron.schedule('* * * * *', logQuote);
// cron.schedule('* * * * *', () => {
//   console.log('Cron job is running every minute! my name is juniad ');
// });

cron.schedule('0 1 * * * *', () => {
  console.log('⏰ Running task at minute AM every day! ' );
});

// Socket.IO Event Listeners
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  socket.on('sendNotification', (data) => {
    console.log('Notification received:', data);
    io.to(data.userId).emit('receiveNotification', data.message);
  });
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Middleware Setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// CORS Configuration
app.use(
  cors({
    origin: 'http://localhost:5173', // Frontend URL
    credentials: true,
  })
);

// Session and Passport Initialization
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'secret-key', // Replace with a secure key
    resave: false,
    saveUninitialized: true,
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/api/users', userRouter);
app.use('/api/uploads', uploadRoutes);
app.use('/api/category', categoryRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/config/stripe', stripeRoutes);

// Facebook OAuth Routes
app.get(
  '/auth/facebook',
  passport.authenticate('facebook', { scope: ['email'] })
);
app.get(
  '/auth/facebook/callback',
  passport.authenticate('facebook', {
    failureRedirect: '/auth/social/failure',
    failureMessage: true,
  }),
  (req, res) => {
    const baseUrl = 'http://localhost:5173'; // Frontend URL
    res.redirect(`${baseUrl}?t=${req.user.socialAccessToken}&facebookk=n`);
  }
);
app.set('io', io); // Make io available globally
// QR Code Generation Route
app.get('/barcode', async (req, res) => {
  const { text } = req.query;
  try {
    const qrCodeUrl = await QRCode.toDataURL(text || 'default-text'); // Generate QR code URL
    res.send(qrCodeUrl);
  } catch (err) {
    res.status(500).send('Failed to generate QR code');
  }
});

// PayPal Config Route
app.get('/api/config/paypal', (req, res) => {
  res.send({ clientId: process.env.PAYPAL_CLIENT_ID });
});

// Static File Serving
const __dirname = path.resolve();
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

// Start Server
const PORT = process.env.PORT || 5019;
mongoose.connection.once('open', () => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
