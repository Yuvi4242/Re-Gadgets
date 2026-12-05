// Sends a standardized JSON response { success, message, data? }, omitting data when null.
export const apiResponse = (res, statusCode, success, message, data = null) => {
  const payload = { success, message };
  if (data !== null) payload.data = data;
  return res.status(statusCode).json(payload);
};
