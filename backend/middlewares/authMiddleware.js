// middlewares/authMiddleware.js
const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  // 1. Get the token from the request header
  const token = req.header('x-auth-token');

  // 2. Check if no token is provided
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // 3. If a token exists, verify it
  try {
    // jwt.verify will decode the token. If it's not valid, it will throw an error.
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // If the token is valid, the 'decoded' variable will contain the payload
    // (which includes the user's ID). We attach this to the request object
    // so that our protected routes can access it.
    req.user = decoded.user;

    // The 'next()' function passes control to the next middleware function in the stack.
    // In our case, this will be the actual route handler (e.g., createBlog).
    next();

  } catch (err) {
    // This block will run if the token is not valid
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

module.exports = { protect };