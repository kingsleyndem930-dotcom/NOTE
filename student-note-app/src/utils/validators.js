export function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}

export function validateRegistration({ name, email, password, confirmPassword }) {
  if (!name.trim() || !email.trim() || !password || !confirmPassword) {
    return "All fields are required.";
  }

  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long.";
  }

  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }

  return "";
}

export function validateLogin({ email, password }) {
  if (!email.trim() || !password) {
    return "Please enter both your email and password.";
  }

  if (!isValidEmail(email)) {
    return "Please enter a valid email address.";
  }

  return "";
}

export function validateNote({ title, subject, content }) {
  if (!title.trim() || !subject.trim() || !content.trim()) {
    return "Please fill in the title, subject, and content.";
  }

  return "";
}
