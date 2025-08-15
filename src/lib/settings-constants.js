export const DEFAULT_PROFILE = {
  username: "johndoe123",
  displayName: "John Doe",
  email: "john.doe@example.com",
  phone: "+855 12 345 678",
  profilePicture: "/placeholder.svg?height=120&width=120",
};

export const DEFAULT_PREFERENCES = {
  emailNotifications: true,
  smsNotifications: false,
  pushNotifications: true,
  marketingEmails: false,
};

export const ACCOUNT_ACTIONS = [
  {
    id: "changePassword",
    label: "Change Password",
    icon: "key",
    danger: false,
    description: "Update your account password",
  },
  {
    id: "pauseNotifications",
    label: "Pause Notifications",
    icon: "bell-slash",
    danger: false,
    description: "Temporarily disable all notifications",
  },
  {
    id: "signOut",
    label: "Sign Out",
    icon: "sign-out",
    danger: true,
    description: "Sign out of your account",
  },
  {
    id: "deleteAccount",
    label: "Delete Account",
    icon: "trash",
    danger: true,
    description: "Permanently delete your account",
  },
];

export const FORM_VALIDATION = {
  username: {
    minLength: 3,
    maxLength: 20,
    pattern: /^[a-zA-Z0-9_]+$/,
    message:
      "Username must be 3-20 characters and contain only letters, numbers, and underscores",
  },
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address",
  },
  phone: {
    pattern: /^\+?[\d\s\-$$$$]+$/,
    message: "Please enter a valid phone number",
  },
};
