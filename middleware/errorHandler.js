module.exports = (req, res, next) => {
  console.error("Error occurred:", err.message);
  res.status(err.status || 500).json({ 
    status: "error", 
    message: err.message || 'Internal Server Error' ,
  });
};
