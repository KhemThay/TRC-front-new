import { signal } from '@angular/core';

// ─── Generic Require Validator ───
export function useRequireValidator() {
    const errors: Record<string, string> = {};

    const validateField = (field: string, value: any, message: string): boolean => {
        errors[field] = value ? '' : message;
        return !errors[field];
    };

    const resetValidator = () => {
        for (const key in errors) {
            delete errors[key];
        }
    };

    return { errors, validateField, resetValidator };
}

// ─── Login Validator ───
export function useLoginValidator() {
    const errors = {
        username: signal(''),
        password: signal(''),
    };

    const validateUsername = (value: string): boolean => {
        if (!value) {
            errors.username.set('Please enter your username.');
            return false;
        }
        errors.username.set('');
        return true;
    };

    const validatePassword = (value: string): boolean => {
        if (!value) {
            errors.password.set('Please enter your password.');
            return false;
        }
        errors.password.set('');
        return true;
    };

    const resetErrors = () => {
        errors.username.set('');
        errors.password.set('');
    };

    return { errors, validateUsername, validatePassword, resetErrors };
}

// ─── OTP Validator ───
export function useOtpValidator() {
    const errors = {
        otp: signal(''),
    };

    const validateOtp = (value: string): boolean => {
        if (!value) {
            errors.otp.set('Please enter the OTP code.');
            return false;
        }

        const otpRegex = /^\d{6}$/;
        if (!otpRegex.test(value)) {
            errors.otp.set('OTP must be a 6-digit number.');
            return false;
        }

        errors.otp.set('');
        return true;
    };

    const resetErrors = () => {
        errors.otp.set('');
    };

    return { errors, validateOtp, resetErrors };
}
