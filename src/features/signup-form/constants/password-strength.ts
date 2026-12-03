export type PasswordStrength = 0 | 1 | 2 | 3 | 4;

/**
 * Pontua a senha de 0 a 4: tamanho mínimo, maiúsculas e minúsculas, números e símbolos.
 * Senha vazia é 0; qualquer senha preenchida vale pelo menos 1.
 */
export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return 0;

  const checks = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;

  return Math.max(score, 1) as PasswordStrength;
}

export const PASSWORD_STRENGTH_LABELS: Record<PasswordStrength, string> = {
  0: '',
  1: 'Senha fraca',
  2: 'Senha média',
  3: 'Senha forte',
  4: 'Senha muito forte',
};
