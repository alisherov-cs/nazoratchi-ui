export type LoginPayload = {
  credential: string;
  mode: 'phone' | 'username';
};

export type LoginResponse = {
  token: string;
  user: {
    id: string;
    name: string;
    role: 'ADMIN' | 'MANAGER' | 'EMPLOYEE';
  };
};

export async function loginRequest(payload: LoginPayload): Promise<LoginResponse> {
  await new Promise((resolve) => setTimeout(resolve, 650));

  const token = `${payload.mode}:${payload.credential || 'guest'}:demo-token`;

  return {
    token,
    user: {
      id: 'demo-user',
      name: payload.credential.trim() || 'Demo User',
      role: 'ADMIN',
    },
  };
}
