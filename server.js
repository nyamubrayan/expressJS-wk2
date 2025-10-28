const express = require('express');
const app = express();
const port = process.env.PORT || 3000;


// Middleware to parse JSON
app.use(express.json());
app.use(require('./middleware/logger'));

// Sample route
app.get('/', (req, res) => {
  res.send('Welcome to the Express Products API!');
});

// Product routes
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes);

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


// Logger middleware
const logger = require('./middleware/logger');
app.use(logger);

// Error handling middleware
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);