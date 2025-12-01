export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\+?[\d\s\-()]+$/;
  return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10;
}

export function isValidCreditCard(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

export function isValidPostalCode(
  postalCode: string,
  country?: 'US' | 'CA' | 'UK'
): boolean {
  if (country === 'US') {
    return /^\d{5}(-\d{4})?$/.test(postalCode);
  } else if (country === 'CA') {
    return /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/i.test(postalCode);
  } else if (country === 'UK') {
    return /^[A-Z]{1,2}\d{1,2}\s?\d[A-Z]{2}$/i.test(postalCode);
  }
  return /^[\w\s-]{3,10}$/.test(postalCode);
}

export function validatePassword(
  password: string,
  options: {
    minLength?: number;
    requireUppercase?: boolean;
    requireLowercase?: boolean;
    requireNumbers?: boolean;
    requireSpecialChars?: boolean;
  } = {}
): {
  isValid: boolean;
  strength: 'weak' | 'medium' | 'strong';
  feedback: string[];
} {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumbers = true,
    requireSpecialChars = true,
  } = options;

  const feedback: string[] = [];
  let strength = 0;

  if (password.length < minLength) {
    feedback.push(`Password must be at least ${minLength} characters`);
  } else {
    strength++;
  }

  if (requireUppercase && !/[A-Z]/.test(password)) {
    feedback.push('Password must contain uppercase letters');
  } else if (requireUppercase) {
    strength++;
  }

  if (requireLowercase && !/[a-z]/.test(password)) {
    feedback.push('Password must contain lowercase letters');
  } else if (requireLowercase) {
    strength++;
  }

  if (requireNumbers && !/\d/.test(password)) {
    feedback.push('Password must contain numbers');
  } else if (requireNumbers) {
    strength++;
  }

  if (requireSpecialChars && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    feedback.push('Password must contain special characters');
  } else if (requireSpecialChars) {
    strength++;
  }

  const strengthLabel =
    strength <= 2 ? 'weak' : strength <= 4 ? 'medium' : 'strong';

  return {
    isValid: feedback.length === 0,
    strength: strengthLabel,
    feedback,
  };
}

export function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

export function isValidIPv4(ip: string): boolean {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  
  return parts.every((part) => {
    const num = parseInt(part, 10);
    return num >= 0 && num <= 255 && part === String(num);
  });
}
