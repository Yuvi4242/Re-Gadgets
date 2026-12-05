import rateLimit from 'express-rate-limit';

// Limits authentication endpoints to 20 requests per 15-minute window per IP
// to mitigate brute-force login and OTP abuse.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.',
  },
});
