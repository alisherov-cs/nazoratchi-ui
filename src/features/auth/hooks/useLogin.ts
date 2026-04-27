import { useMutation } from '@tanstack/react-query';
import { loginRequest, type LoginPayload } from '../api/login';

export function useLogin() {
  return useMutation({
    mutationFn: (payload: LoginPayload) => loginRequest(payload),
  });
}
