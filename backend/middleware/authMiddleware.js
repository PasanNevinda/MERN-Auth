import jwt from 'jsonwebtoken';

// Authorization header should be in the format
// Authorization: Bearer <token>

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1]; // Get the token part after "Bearer"

  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, (err, decoded) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' }); // forbidden
    }
    req.user = decoded; // Attach decoded token data to request object
    next();
  });
};

export const verifyRole = (role) => {
  return (req, res, next) => {
    const userRole = req.user?.role;
    if (!req.user || userRole !== role) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

// if the user has one of the allowed roles, allow access
// roles: string []  => roles.includes(req.user.role)
