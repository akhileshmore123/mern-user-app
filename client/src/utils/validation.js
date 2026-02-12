// Form validation utilities

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateMobile = (mobile) => {
  const mobileRegex = /^[0-9]{10}$/;
  return mobileRegex.test(mobile);
};

export const validateName = (name) => {
  return name && name.trim().length >= 2 && name.trim().length <= 50;
};

export const validateRequired = (value) => {
  return value && value.trim().length > 0;
};

export const validateFile = (file, maxSize = 5 * 1024 * 1024, allowedTypes = ['image/jpeg', 'image/png', 'image/gif']) => {
  if (!file) return { valid: true }; // Optional field
  
  if (file.size > maxSize) {
    return { valid: false, message: 'File size must be less than 5MB' };
  }
  
  if (!allowedTypes.includes(file.type)) {
    return { valid: false, message: 'Only JPEG, PNG, and GIF images are allowed' };
  }
  
  return { valid: true };
};

export const validateUserForm = (formData, profileFile) => {
  const errors = {};
  
  // First Name validation
  if (!validateRequired(formData.firstName)) {
    errors.firstName = 'First name is required';
  } else if (!validateName(formData.firstName)) {
    errors.firstName = 'First name must be between 2 and 50 characters';
  }
  
  // Last Name validation
  if (!validateRequired(formData.lastName)) {
    errors.lastName = 'Last name is required';
  } else if (!validateName(formData.lastName)) {
    errors.lastName = 'Last name must be between 2 and 50 characters';
  }
  
  // Email validation
  if (!validateRequired(formData.email)) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  // Mobile validation
  if (!validateRequired(formData.mobile)) {
    errors.mobile = 'Mobile number is required';
  } else if (!validateMobile(formData.mobile)) {
    errors.mobile = 'Please enter a valid 10-digit mobile number';
  }
  
  // Gender validation
  if (!validateRequired(formData.gender)) {
    errors.gender = 'Please select a gender';
  }
  
  // Location validation (optional but if provided, should be valid)
  if (formData.location && formData.location.trim().length > 0) {
    if (formData.location.trim().length < 2 || formData.location.trim().length > 100) {
      errors.location = 'Location must be between 2 and 100 characters';
    }
  }
  
  // Profile image validation
  const fileValidation = validateFile(profileFile);
  if (!fileValidation.valid) {
    errors.profile = fileValidation.message;
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const getFieldValidationClass = (fieldName, errors, touched) => {
  if (!touched[fieldName]) return '';
  return errors[fieldName] ? 'is-invalid' : 'is-valid';
};

export const getErrorMessage = (fieldName, errors, touched) => {
  if (!touched[fieldName]) return '';
  return errors[fieldName] || '';
};
