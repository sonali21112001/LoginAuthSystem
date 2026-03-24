export function validateSignup(
  name: string,
  email: string,
  password: string,
  confirmPassword: string
) {
  // Implement signup validation logic here
  const errors: any = {};

  if (!name) errors. name = "Name is required.";
  if (!email.includes("@")) errors.email = "Invalid email address.";
  if (password.length < 6) 
    errors.password = "Password must be at least 6 characters.";
  if (password !== confirmPassword) 
    errors.confirmPassword = "Passwords do not match.";

  return errors;
}

export function validateLogin(email: string, password: string) {
  // Implement login validation logic here
  const errors: any = {};
  if (!email){errors.email = "Email is required.";
  } else if (!email.includes("@")) {
    errors.email = "Invalid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 6) {
    errors.password = "Password must be at least 6 characters.";
  }

  return errors;
}