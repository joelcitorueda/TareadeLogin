export interface User {
  id?: number;
  email: string;
  username: string;
  createdAt: Date;
  updatedAt: Date;
}

export const createUser = (email: string, username: string): User => ({
  email,
  username,
  createdAt: new Date(),
  updatedAt: new Date(),
});
