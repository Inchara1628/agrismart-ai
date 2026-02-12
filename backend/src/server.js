import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/database.js';
import authRoutes from './routes/auth.routes.js';
import weatherRoutes from './routes/weather.routes.js';      // ADD THIS
import irrigationRoutes from './routes/irrigation.routes.js'; // ADD THIS
import soilRoutes from './routes/soil.routes.js';            // ADD THIS
// ADD THESE IMPORTS at top with other route imports:
import sustainabilityRoutes from './routes/sustainability.routes.js';
import schemesRoutes from './routes/schemes.routes.js';
import marketRoutes from './routes/market.routes.js';
import cropRoutes from './routes/crop.routes.js';
import diseaseRoutes from './routes/disease.routes.js';




// Load environment variables
dotenv.config();

// Initialize express
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Health check route - MUST be before other routes
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'AgriSmart AI Server is running!',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/weather', weatherRoutes);      // ADD THIS
app.use('/api/irrigation', irrigationRoutes); // ADD THIS
app.use('/api/soil', soilRoutes);            // ADD THIS
// ADD THESE ROUTES after existing routes:
app.use('/api/sustainability', sustainabilityRoutes);
app.use('/api/schemes', schemesRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/crops', cropRoutes);
app.use('/api/disease', diseaseRoutes);


// 404 handler - MUST be after all routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('═══════════════════════════════════════════════════════');
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 API URL: http://localhost:${PORT}/api`);
  console.log(`🏥 Health: http://localhost:${PORT}/api/health`);
  console.log('═══════════════════════════════════════════════════════');
});