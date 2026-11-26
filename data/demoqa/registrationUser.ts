export interface RegistrationUser {
  firstName: string;
  lastName: string;
  userName: string;
  password: string;
}

export const weakPassword = '123456';

export function newRegistrationUser(): RegistrationUser {
  return {
    firstName: 'Ana',
    lastName: 'Prueba',
    userName: `qa_user_${Date.now()}`,
    password: 'Prueba123!',
  };
}
