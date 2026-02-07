const TransactionLog = require('../models/TransactionLog');

const loggingMiddleware = (req, res, next) => {
  const originalSend = res.send;
  const originalJson = res.json;

  res.send = function(data) {
    res.send = originalSend;
    logRequest(req, res, null);
    return res.send(data);
  };

  res.json = function(data) {
    res.json = originalJson;
    const error = res.statusCode >= 400 ? (data.error || 'Error occurred') : null;
    logRequest(req, res, error);
    return res.json(data);
  };

  next();
};

const logRequest = async (req, res, error) => {
  try {
    const log = new TransactionLog({
      email: req.email || 'anonymous',
      endpoint: req.path,
      method: req.method,
      statusCode: res.statusCode,
      error: error
    });
    await log.save();
  } catch (err) {
    console.error('Logging error:', err);
  }
};

module.exports = loggingMiddleware;
