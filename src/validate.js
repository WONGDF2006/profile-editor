export const BIO_LIMIT = 200;
export const PHOTO_LIMIT = 2 * 1024 * 1024;   // 2 MB

export const MAJORS = [
  'Computer Engineering',
  'Software',
  'Artificial Intelligence',
  'Electronic Engineering',
  'Industrial Engineering',
  'Business Administration',
  'Visual Design',
];

// Returns an errors object: no keys means every field is valid
export function validate(form, photo) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = 'Enter your full name (at least 2 characters).';
  if (!/^\d{10}$/.test(form.studentId)) errors.studentId = 'Student ID must be exactly 10 digits.';
  if (!form.major) errors.major = 'Choose your major.';
  if (!form.year) errors.year = 'Choose your year (1–4).';
  if (!form.bio.trim()) errors.bio = 'Write a short bio.';
  else if (form.bio.length > BIO_LIMIT) errors.bio = `Bio must be ${BIO_LIMIT} characters or fewer.`;
  if (!photo) errors.photo = 'Choose a profile photo.';
  else if (!photo.type.startsWith('image/')) errors.photo = 'The photo must be an image file (JPG, PNG, …).';
  else if (photo.size > PHOTO_LIMIT) errors.photo = 'The photo must be smaller than 2 MB.';
  return errors;
}
