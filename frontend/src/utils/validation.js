export const rules = {
  name: (v) => (v.trim().length >= 3 ? '' : 'Enter your full name.'),
  roll: (v) => (/^[A-Za-z0-9\-\/]{5,20}$/.test(v.trim()) ? '' : 'Enter a valid roll number.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address.'),
  phone: (v) => (/^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number.'),
  course: (v) => (v ? '' : 'Select your course or branch.'),
  year: (v) => (v ? '' : 'Select your year of study.'),
  sec: (v) => (v ? '' : 'Select your section.'),
  password: (v) => (v.length >= 8 && /\d/.test(v) && /[^A-Za-z0-9]/.test(v) ? '' : 'Use 8+ characters with a number and a symbol.'),
  confirm: (v, d) => (v && v === d.password ? '' : 'Passwords do not match.'),
};
export function validate(data) {
  const errors = {};
  for (const k in rules) { const m = rules[k](data[k] || '', data); if (m) errors[k] = m; }
  return errors;
}
