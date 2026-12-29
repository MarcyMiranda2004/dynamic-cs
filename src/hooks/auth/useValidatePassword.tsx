import {useMemo} from "react";

export interface PasswordCheckItem {
  check: boolean;
  errorMessage: string;
}

export interface PasswordChecks {
  minLength: PasswordCheckItem;
  hasLowercase: PasswordCheckItem;
  hasUppercase: PasswordCheckItem;
  hasNumber: PasswordCheckItem;
  hasSpecialChar: PasswordCheckItem;
}

const SPECIAL_CHAR_REGEX = /[^A-Za-z0-9]/;

// Password rules and the message listing the missing ones
export function useValidatePassword(password: string): {
  isValid: boolean;
  checks: PasswordChecks;
  errorMessage: string | null;
} {
  const validatePassword = useMemo(() => {
    const checks: PasswordChecks = {
    minLength: { check: password.length >= 6, errorMessage: "6 caratteri" },
      hasLowercase:{ check: /[a-z]/.test(password), errorMessage: "una lettera minuscola" },
      hasUppercase: { check: /[A-Z]/.test(password), errorMessage: "una lettera maiuscola" },
      hasNumber: { check: /\d/.test(password), errorMessage: "un numero" },
      hasSpecialChar: { check: SPECIAL_CHAR_REGEX.test(password), errorMessage: "un carattere speciale" },
    };

    const isValid = Object.values(checks).every((item) => item.check);

    const getMessage = () => {
      const messages = [];

      if (!checks.minLength.check) messages.push(checks.minLength.errorMessage);
      if (!checks.hasLowercase.check) messages.push(checks.hasLowercase.errorMessage);
      if (!checks.hasUppercase.check) messages.push(checks.hasUppercase.errorMessage);
      if (!checks.hasNumber.check) messages.push(checks.hasNumber.errorMessage);
      if (!checks.hasSpecialChar.check) messages.push(checks.hasSpecialChar.errorMessage);

      const finalMessage = `La password deve contenere almeno ${messages.join(", ")}`
      return finalMessage;
    };

    const errorMessage = isValid ? null : getMessage();

    return { isValid, checks, errorMessage };
  }, [password]);

  return validatePassword;
}