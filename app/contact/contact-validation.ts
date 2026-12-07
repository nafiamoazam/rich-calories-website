export type ContactValues = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!/[\p{L}]{2}/u.test(values.name.trim())) errors.name = "Enter a name containing at least 2 letters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (values.subject.trim().length < 3) errors.subject = "Enter a subject of at least 3 characters.";
  if (values.message.trim().length < 10) errors.message = "Please write at least 10 characters.";
  return errors;
}
