export const expectedMessages = {
  bookStore: {
    addedToCollection: 'Book added to your collection.',
    alreadyInCollection: 'Book already present in the your collection!',
  },
  login: {
    invalidCredentials: 'Invalid username or password!',
  },
  register: {
    success: 'User Registered Successfully.',
    invalidPassword:
      "Passwords must have at least one non alphanumeric character, one digit ('0'-'9'), one uppercase ('A'-'Z'), one lowercase ('a'-'z'), one special character and Password must be eight characters or longer.",
  },
} as const;
