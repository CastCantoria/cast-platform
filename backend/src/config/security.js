// backend/src/config/security.js
export const securityConfig = {
  // JWT Configuration
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d'
  },

  // Password Security
  password: {
    saltRounds: parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12,
    minLength: 8,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSpecialChars: true
  },

  // Rate Limiting
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Trop de requêtes depuis cette IP, veuillez réessayer plus tard.'
  },

  // CORS Configuration
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
      'Content-Type',
      'Authorization',
      'X-Requested-With',
      'x-auth-token'
    ]
  },

  // Upload Security
  upload: {
    maxFileSize: parseInt(process.env.UPLOAD_MAX_SIZE) || 10 * 1024 * 1024, // 10MB
    maxFiles: parseInt(process.env.UPLOAD_MAX_FILE_COUNT) || 10,
    allowedMimeTypes: (process.env.ALLOWED_FILE_TYPES || '').split(','),
    scanForViruses: process.env.UPLOAD_SCAN_ANTIVIRUS === 'true',
    validateMimeType: process.env.UPLOAD_VALIDATE_MIMETYPE !== 'false'
  },

  // Session Security
  session: {
    cookie: {
      secure: process.env.SESSION_COOKIE_SECURE === 'true',
      httpOnly: process.env.SESSION_COOKIE_HTTPONLY !== 'false',
      sameSite: process.env.SESSION_COOKIE_SAMESITE || 'lax',
      maxAge: parseInt(process.env.SESSION_TIMEOUT) || 60 * 60 * 1000 // 1 hour
    }
  },

  // Headers Security
  headers: {
    enabled: process.env.SECURITY_HEADERS_ENABLED !== 'false',
    hsts: {
      enabled: process.env.HSTS_ENABLED === 'true',
      maxAge: parseInt(process.env.HSTS_MAX_AGE) || 31536000
    },
    csp: {
      enabled: process.env.CONTENT_SECURITY_POLICY_ENABLED === 'true'
    },
    xss: {
      enabled: process.env.XSS_PROTECTION_ENABLED !== 'false'
    }
  }
};

export default securityConfig;