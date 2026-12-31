export type Role = 'customer' | 'technician';

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  passwordHash: string; // empty for the built-in demo accounts
};

export const cleanEmail = (email: string) => email.trim().toLowerCase();

export const findUser = (users: User[], email: string) => users.find((u) => u.email === cleanEmail(email));

export const passwordError = (password: string) =>
  password.length < 8 ? 'Password needs at least 8 characters' : null;

export function validateSignup(form: { name: string; email: string; password: string }, users: User[]) {
  if (!form.name.trim()) return 'Enter your name';
  if (!/^\S+@\S+\.\S+$/.test(cleanEmail(form.email))) return 'Enter a valid email';
  if (findUser(users, form.email)) return 'This email is already registered';
  return passwordError(form.password);
}
