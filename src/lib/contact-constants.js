export const CONTACT_INFO = {
  address: "301st, RUPP, Phnom Penh, Cambodia",
  phone: "(480) 555-0103",
  email: "fixie@rupp.edu.com",
  website: "www.fixie.rupp.edu.com",
};

export const CONTACT_BUTTONS = [
  {
    icon: "location",
    label: "Location",
    action: "location",
    value: CONTACT_INFO.address,
  },
  {
    icon: "phone",
    label: "Phone",
    action: "phone",
    value: CONTACT_INFO.phone,
  },
  {
    icon: "email",
    label: "Email",
    action: "email",
    value: CONTACT_INFO.email,
  },
];

export const SOCIAL_BUTTONS = [
  {
    icon: "facebook",
    label: "Facebook",
    action: "facebook",
    url: "https://facebook.com/fixieweb",
    colorClass: "text-blue-600 hover:text-blue-700",
  },
  {
    icon: "instagram",
    label: "Instagram",
    action: "instagram",
    url: "https://instagram.com/fixieweb",
    colorClass: "text-pink-600 hover:text-pink-700",
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    action: "linkedin",
    url: "https://linkedin.com/company/fixieweb",
    colorClass: "text-blue-700 hover:text-blue-800",
  },
];

export const FORM_FIELDS = {
  firstName: {
    label: "First Name",
    type: "text",
    required: true,
    placeholder: "Enter your first name",
  },
  lastName: {
    label: "Last Name",
    type: "text",
    required: true,
    placeholder: "Enter your last name",
  },
  email: {
    label: "Email",
    type: "email",
    required: true,
    placeholder: "Enter your email address",
    icon: "envelope",
  },
  phone: {
    label: "Phone",
    type: "tel",
    required: true,
    placeholder: "Enter your phone number",
    icon: "phone",
  },
  message: {
    label: "Your Message",
    type: "textarea",
    required: true,
    placeholder: "Write your message here...",
    icon: "message",
    rows: 5,
  },
};
