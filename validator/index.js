const { body, validationResult } = require('express-validator');

exports.userSignupValidator = [
  body('name').notEmpty().withMessage('Name is required'),

  body('email')
    .isLength({ min: 4, max: 32 })
    .withMessage('Email must be between 4 to 32 characters')
    .isEmail()
    .withMessage('Must be a valid email address')
    .custom((value) => {
      const localPart = value.split('@')[0] || '';
      if (localPart.length < 4) {
        throw new Error('Email prefix too short (minimum 4 characters)');
      }
      if (/^\d+$/.test(localPart)) {
        throw new Error('Email prefix cannot consist only of numbers');
      }
      return true;
    }),

  body('password')
    .notEmpty()
    .withMessage('Password is required')
    .isLength({ min: 8 })
    .withMessage('Password must contain at least 8 characters')
    .matches(/\d/)
    .withMessage('Password must contain a number'),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const firstError = errors.array()[0].msg;
      return res.status(400).json({ error: firstError });
    }
    next();
  },
];
