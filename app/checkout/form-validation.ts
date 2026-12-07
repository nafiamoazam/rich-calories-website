export type Fulfillment = "delivery" | "pickup";
export type FormValues = { fullName: string; phone: string; email: string; address: string; area: string; instructions: string };
export type FieldErrors = Partial<Record<keyof FormValues, string>>;

export function validateCustomerDetails(values: FormValues, fulfillment: Fulfillment): FieldErrors {
  const errors: FieldErrors = {};
  if (!/[\p{L}]{2}/u.test(values.fullName.trim())) errors.fullName = "Enter a name containing at least 2 letters.";
  const digits = values.phone.replace(/\D/g, "");
  if (!/^\+?[0-9][0-9\s().-]*$/.test(values.phone.trim()) || digits.length < 7 || digits.length > 15) {
    errors.phone = "Enter a valid phone number with 7 to 15 digits.";
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "Enter a valid email address, or leave this field blank.";
  if (fulfillment === "delivery") {
    if (values.address.trim().length < 5) errors.address = "Enter a delivery address of at least 5 characters.";
    if (values.area.trim().length < 2) errors.area = "Enter an area or neighbourhood.";
  }
  if (values.instructions.length > 400) errors.instructions = "Keep instructions under 400 characters.";
  return errors;
}
