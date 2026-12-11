export type PasswordStrengthLevel = 'WEAK' | 'MEDIUM' | 'STRONG';

export interface PasswordEvaluation {
  level: PasswordStrengthLevel;
  label: 'Password lemah' | 'Password sedang' | 'Password kuat';
  score: number; // 0 to 5
  checks: {
    minLength: boolean;
    hasUpper: boolean;
    hasLower: boolean;
    hasNumber: boolean;
    hasSpecial: boolean;
  };
}

export function evaluatePasswordStrength(password: string): PasswordEvaluation {
  const checks = {
    minLength: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasLower: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecial: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  if (score <= 2) {
    return { level: 'WEAK', label: 'Password lemah', score, checks };
  }
  if (score <= 4) {
    return { level: 'MEDIUM', label: 'Password sedang', score, checks };
  }
  return { level: 'STRONG', label: 'Password kuat', score, checks };
}
