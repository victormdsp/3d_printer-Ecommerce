interface ILogin {
  UserEmail: string;
  UserPassword: string;
}

interface ILoginCreate {
    UserName: string;
    UserEmail: string;
    UserPassword: string;
}

interface ILoginForgot {
    UserEmail: string;
}

export type { ILogin, ILoginCreate, ILoginForgot };