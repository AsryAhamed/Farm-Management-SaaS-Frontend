import { REGEX } from '../utils/constants';

/**
 * Validation Service
 */
class ValidationService {
  // Email validation
  validateEmail(email) {
    if (!email) {
      return { valid: false, message: 'Email is required' };
    }
    if (!REGEX.EMAIL.test(email)) {
      return { valid: false, message: 'Invalid email format' };
    }
    return { valid: true };
  }

  // Password validation
  validatePassword(password) {
    if (!password) {
      return { valid: false, message: 'Password is required' };
    }
    if (password.length < 6) {
      return { valid: false, message: 'Password must be at least 6 characters' };
    }
    return { valid: true };
  }

  // Phone validation (Sri Lankan format)
  validatePhone(phone) {
    if (!phone) {
      return { valid: true }; // Phone is optional
    }
    if (!REGEX.PHONE.test(phone)) {
      return { valid: false, message: 'Invalid phone number format' };
    }
    return { valid: true };
  }

  // Required field validation
  validateRequired(value, fieldName = 'This field') {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return { valid: false, message: `${fieldName} is required` };
    }
    return { valid: true };
  }

  // Number validation
  validateNumber(value, fieldName = 'Value', min = null, max = null) {
    if (!value && value !== 0) {
      return { valid: false, message: `${fieldName} is required` };
    }

    const num = parseFloat(value);
    if (isNaN(num)) {
      return { valid: false, message: `${fieldName} must be a number` };
    }

    if (min !== null && num < min) {
      return { valid: false, message: `${fieldName} must be at least ${min}` };
    }

    if (max !== null && num > max) {
      return { valid: false, message: `${fieldName} must be at most ${max}` };
    }

    return { valid: true };
  }

  // Positive number validation
  validatePositiveNumber(value, fieldName = 'Value') {
    const result = this.validateNumber(value, fieldName, 0);
    if (!result.valid) return result;

    if (parseFloat(value) <= 0) {
      return { valid: false, message: `${fieldName} must be greater than 0` };
    }

    return { valid: true };
  }

  // Date validation
  validateDate(date, fieldName = 'Date') {
    if (!date) {
      return { valid: false, message: `${fieldName} is required` };
    }

    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      return { valid: false, message: `Invalid ${fieldName.toLowerCase()}` };
    }

    return { valid: true };
  }

  // Date range validation
  validateDateRange(startDate, endDate) {
    const startResult = this.validateDate(startDate, 'Start date');
    if (!startResult.valid) return startResult;

    if (endDate) {
      const endResult = this.validateDate(endDate, 'End date');
      if (!endResult.valid) return endResult;

      if (new Date(endDate) < new Date(startDate)) {
        return { valid: false, message: 'End date must be after start date' };
      }
    }

    return { valid: true };
  }

  // Form validation
  validateForm(formData, rules) {
    const errors = {};

    Object.keys(rules).forEach(field => {
      const rule = rules[field];
      const value = formData[field];

      if (rule.required) {
        const result = this.validateRequired(value, rule.label || field);
        if (!result.valid) {
          errors[field] = result.message;
          return;
        }
      }

      if (rule.type === 'email' && value) {
        const result = this.validateEmail(value);
        if (!result.valid) {
          errors[field] = result.message;
          return;
        }
      }

      if (rule.type === 'phone' && value) {
        const result = this.validatePhone(value);
        if (!result.valid) {
          errors[field] = result.message;
          return;
        }
      }

      if (rule.type === 'number' && value) {
        const result = this.validateNumber(value, rule.label || field, rule.min, rule.max);
        if (!result.valid) {
          errors[field] = result.message;
          return;
        }
      }

      if (rule.type === 'date' && value) {
        const result = this.validateDate(value, rule.label || field);
        if (!result.valid) {
          errors[field] = result.message;
          return;
        }
      }

      if (rule.custom && value) {
        const result = rule.custom(value);
        if (!result.valid) {
          errors[field] = result.message;
        }
      }
    });

    return {
      valid: Object.keys(errors).length === 0,
      errors
    };
  }
}

export default new ValidationService();