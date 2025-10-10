// backend/src/middleware/security.js
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { securityConfig } from '../config/security.js';

// ==================== RATE LIMITING ====================
export const createRateLimit = (options = {}) => {
  return rateLimit({
    windowMs: securityConfig?.rateLimit?.windowMs || 15 * 60 * 1000, // 15 min par défaut
    max: securityConfig?.rateLimit?.max || 100, // 100 requêtes par défaut
    message: securityConfig?.rateLimit?.message || 'Trop de requêtes, réessayez plus tard.',
    standardHeaders: true,
    legacyHeaders: false,
    ...options
  });
};

// ==================== SECURITY HEADERS ====================
export const securityHeaders = () => {
  return helmet({
    contentSecurityPolicy: securityConfig?.headers?.csp?.enabled
      ? {
          directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            scriptSrc: ["'self'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'"],
            fontSrc: ["'self'"],
            objectSrc: ["'none'"],
            mediaSrc: ["'self'"],
            frameSrc: ["'none'"]
          }
        }
      : false,

    hsts: securityConfig?.headers?.hsts?.enabled
      ? {
          maxAge: securityConfig.headers.hsts.maxAge,
          includeSubDomains: true,
          preload: true
        }
      : false,

    // Helmet v6 n'a plus xssFilter, il est obsolète
    xssFilter: false,
    noSniff: true,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
  });
};

// ==================== INPUT VALIDATION / SANITIZATION ====================
export const sanitizeInput = (req, res, next) => {
  const strictMode = securityConfig?.inputValidation?.strict || false;

  if (strictMode) {
    const sanitize = (obj) => {
      for (let key in obj) {
        if (typeof obj[key] === 'string') {
          obj[key] = obj[key]
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;')
            .replace(/\//g, '&#x2F;');
        } else if (typeof obj[key] === 'object' && obj[key] !== null) {
          sanitize(obj[key]);
        }
      }
    };

    if (req.body) sanitize(req.body);
    if (req.query) sanitize(req.query);
    if (req.params) sanitize(req.params);
  }

  next();
};

// ==================== CORS CONFIGURATION ====================
export const corsMiddleware = (req, res, next) => {
  const origin = req.headers.origin;
  const allowedOrigins = securityConfig?.cors?.origin
    ? securityConfig.cors.origin.split(',')
    : ['http://localhost:3000'];

  if (allowedOrigins.includes(origin)) {
    res.header('Access-Control-Allow-Origin', origin);
  }

  res.header(
    'Access-Control-Allow-Credentials',
    securityConfig?.cors?.credentials?.toString() || 'true'
  );
  res.header(
    'Access-Control-Allow-Methods',
    securityConfig?.cors?.methods?.join(',') || 'GET,POST,PUT,DELETE,OPTIONS'
  );
  res.header(
    'Access-Control-Allow-Headers',
    securityConfig?.cors?.allowedHeaders?.join(',') ||
      'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  next();
};

// ==================== EXPORT ====================
export default {
  createRateLimit,
  securityHeaders,
  sanitizeInput,
  corsMiddleware
};