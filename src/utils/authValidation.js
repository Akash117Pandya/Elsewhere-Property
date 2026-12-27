export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const TONES = ['danger', 'danger', 'clay', 'gold', 'forest', 'forest'];
const LABELS = ['Very weak', 'Very weak', 'Weak', 'Fair', 'Good', 'Strong'];

/** Simple visual strength meter. Demo only; real strength checks belong on the server. */
export function getPasswordStrength(password = '') {
  const value = String(password);
  const score = [
    value.length >= 8,
    value.length >= 12,
    /[a-z]/.test(value) && /[A-Z]/.test(value),
    /\d/.test(value),
    /[^A-Za-z0-9]/.test(value),
  ].filter(Boolean).length;

  return {
    score,
    percent: value ? Math.max(8, Math.round((score / 5) * 100)) : 0,
    label: value ? LABELS[score] : '',
    tone: TONES[score],
  };
}

export function validateLogin({ email = '', password = '' } = {}) {
  const errors = {};
  if (!String(email).trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(String(email).trim())) {
    errors.email = 'Enter a valid email address.';
  }
  if (!password) errors.password = 'Enter your password.';
  return errors;
}

export function validateRegister({
  name = '',
  email = '',
  phone = '',
  password = '',
  confirmPassword = '',
  terms = false,
} = {}) {
  const errors = {};
  if (String(name).trim().length < 2) {
    errors.name = 'Enter your full name.';
  }
  if (!String(email).trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(String(email).trim())) {
    errors.email = 'Enter a valid email address.';
  }
  const phoneDigits = String(phone).replace(/\D/g, '');
  if (!String(phone).trim()) errors.phone = 'Enter your phone number.';
  else if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Enter a valid phone number with 10 to 13 digits.';
  }
  if (!password) {
    errors.password = 'Create a password.';
  } else if (password.length < 8) {
    errors.password = 'Use at least 8 characters.';
  } else if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    errors.password = 'Include at least one letter and one number.';
  }
  if (!confirmPassword) {
    errors.confirmPassword = 'Confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!terms) {
    errors.terms = 'Please accept the terms to continue.';
  }
  return errors;
}

export function validateProfile({
  name = '',
  email = '',
  phone = '',
  country = '',
  dateOfBirth = '',
} = {}) {
  const errors = {};
  if (String(name).trim().length < 2) {
    errors.name = 'Enter your full name.';
  }
  if (!String(email).trim()) errors.email = 'Enter your email address.';
  else if (!EMAIL_PATTERN.test(String(email).trim())) {
    errors.email = 'Enter a valid email address.';
  }
  const phoneDigits = String(phone).replace(/\D/g, '');
  if (String(phone).trim() && (phoneDigits.length < 10 || phoneDigits.length > 13)) {
    errors.phone = 'Enter a valid phone number with 10 to 13 digits.';
  }
  if (!country) errors.country = 'Select your country.';
  if (dateOfBirth) {
    const date = new Date(`${dateOfBirth}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(date.getTime())) {
      errors.dateOfBirth = 'Enter a valid date of birth.';
    } else if (date > today) {
      errors.dateOfBirth = 'Date of birth cannot be in the future.';
    }
  }
  return errors;
}

export function validatePasswordChange({ current = '', next = '', confirm = '' } = {}) {
  const errors = {};
  if (!current) errors.current = 'Enter your current password.';
  if (!next) {
    errors.next = 'Create a new password.';
  } else if (next.length < 8) {
    errors.next = 'Use at least 8 characters.';
  } else if (!/[A-Za-z]/.test(next) || !/\d/.test(next)) {
    errors.next = 'Include at least one letter and one number.';
  } else if (next === current) {
    errors.next = 'Choose a password that is different from your current one.';
  }
  if (!confirm) {
    errors.confirm = 'Confirm your new password.';
  } else if (confirm !== next) {
    errors.confirm = 'Passwords do not match.';
  }
  return errors;
}
