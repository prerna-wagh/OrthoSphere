
import { mockUsers } from "../data/mockUsers";
import type {
  LoginCredentials,
  AuthResponse,
} from "../types/auth.types";

export const loginUser = async (
  credentials: LoginCredentials
): Promise<AuthResponse> => {

  const user = mockUsers.find(
    (item) =>
      item.email === credentials.email &&
      item.password === credentials.password
  );

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const { password, ...userData } = user;

  return {
    user: userData,
    token: `demo-token-${user.id}`,
  };
};
