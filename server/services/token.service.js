import jwt from 'jsonwebtoken';

// Signs a short-lived JWT access token (default 15m) with user id, role, email, and profile status.
export const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, email: user.email, isProfileComplete: user.isProfileComplete },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || '15m' }
  );
};

// Signs a long-lived JWT refresh token (default 7d) containing the user id.
export const generateRefreshToken = (user) => {
  return jwt.sign(
    { id: user._id },
    process.env.REFRESH_TOKEN_SECRET,
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRY || '7d' }
  );
};

// Verifies a JWT string against the provided signing secret and returns the decoded payload.
export const verifyToken = (token, secret) => {
  return jwt.verify(token, secret);
};
