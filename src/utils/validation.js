export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateApplicationForm = (formData) => {
  const errors = {};

  if (!formData.companyName?.trim()) {
    errors.companyName = 'Company name is required';
  }

  if (!formData.role?.trim()) {
    errors.role = 'Role is required';
  }

  if (!formData.status) {
    errors.status = 'Status is required';
  }

  if (!formData.dateApplied) {
    errors.dateApplied = 'Date applied is required';
  }

  if (!formData.location?.trim()) {
    errors.location = 'Location is required';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};

export const validateLoginForm = (formData) => {
  const errors = {};

  if (!formData.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Email is invalid';
  }

  if (!formData.password?.trim()) {
    errors.password = 'Password is required';
  } else if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return { isValid: Object.keys(errors).length === 0, errors };
};
