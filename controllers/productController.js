const products = require('../data/products');
const { v4: uuidv4 } = require('uuid');
const ValidationError = require('../errors/ValidationError');
const asyncWrapper = require('../utils/asyncWrapper');


// Get all products (with filters, search, pagination)
exports.getProducts = asyncWrapper((req, res) => {
  let results = [...products];
  const { category, search, page = 1, limit = 5 } = req.query;

  if (category) {
    results = results.filter(p => p.category === category);
  }
  if (search) {
    results = results.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  const startIndex = (page - 1) * limit;
  const paginated = results.slice(startIndex, startIndex + parseInt(limit));

  res.json({
    total: results.length,
    page: Number(page),
    limit: Number(limit),
    products: paginated
  });
});

// Get product by ID
exports.getProductById = asyncWrapper((req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product)  return res.status(404).json({ message: 'Product not found' });
  res.json(product);
});

// Create a new product
exports.createProduct = asyncWrapper((req, res) => {
  const { name, price, category, description, instock } = req.body;
  if (!name || typeof price !== 'number') {
    throw new ValidationError('Invalid product data');
  }

  const Product = {
    id: uuidv4(),
    name,
    price,
    category,
    description,
    instock
  };
  products.push(Product);
  res.status(201).json(Product);
});


// Update an existing product
exports.updateProduct = asyncWrapper((req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) throw new NotFoundError("Product not found");

  products[index] = { ...products[index], ...req.body };
  res.json(products[index]);
});

// Delete a product
exports.deleteProduct = asyncWrapper((req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) throw new NotFoundError("Product not found");

  const deleted = products.splice(index, 1);
  res.json(deleted[0]);
});
// Get product statistics by category
exports.getStatsByCategory = asyncWrapper((req, res) => {
  const stats = {};
  products.forEach(p => {
    stats[p.category] = (stats[p.category] || 0) + 1;
  });
  res.json(stats);
});

