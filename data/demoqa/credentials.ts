export interface Credentials {
  userName: string;
  password: string;
}

export const validCredentials: Credentials = {
  userName: 'qa_login_playwright',
  password: 'Prueba123!',
};

export const bookOwnerCredentials: Credentials = {
  userName: 'qa_collection_playwright',
  password: 'Prueba123!',
};

export const invalidCredentials: Credentials = {
  userName: 'qa_user_inexistente',
  password: 'Incorrecta123!',
};
