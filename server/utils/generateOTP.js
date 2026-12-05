// Generates a random 6-digit numeric OTP string (100000–999999).
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};
