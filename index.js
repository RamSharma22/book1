const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const cors = require('cors');
const bodyParser = require('body-parser');

// Import route modules
const { general: generalRoutes } = require('./router/general.js');
const { authenticated: authRoutes } = require('./router/auth_users.js');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Session configuration
app.use(session({
  secret: 'fingerprint_customer',
  resave: true,
  saveUninitialized: true,
  cookie: { secure: false, maxAge: 60000 * 30 } // 30 minutes
}));

// JWT Authentication middleware
const authenticateJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (authHeader) {
    const token = authHeader.split(' ')[1];
    
    jwt.verify(token, 'access', (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }
      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};

// Routes
app.use('/customer', generalRoutes);
app.use('/customer/auth/*', authenticateJWT, authRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Online Book Review Application' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Access the application at http://localhost:${PORT}`);
});