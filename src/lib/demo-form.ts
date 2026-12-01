export type DemoValues = {
  name: string;
  email: string;
  company: string;
  phone: string;
  interest: string;
  message: string;
  consent: boolean;
};
export function validateDemo(values: DemoValues) {
  const errors: Partial<Record<keyof DemoValues, string>> = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Please enter a valid email address.";
  if (values.company.trim().length < 2) errors.company = "Please enter your organisation name.";
  if (values.phone.trim() && !/^\+?[\d\s()-]{9,20}$/.test(values.phone.trim()))
    errors.phone = "Please enter a valid phone number.";
  if (!values.interest) errors.interest = "Please select a solution.";
  if (!values.consent) errors.consent = "Please agree to being contacted about this request.";
  return errors;
}
export function demoEmail(values: DemoValues) {
  return `mailto:info@propointtech.co.ke?subject=${encodeURIComponent(`${values.interest} enquiry — ${values.company}`)}&body=${encodeURIComponent(`Name: ${values.name}\nEmail: ${values.email}\nOrganisation: ${values.company}\nPhone: ${values.phone || "Not supplied"}\nInterest: ${values.interest}\n\n${values.message}`)}`;
}
