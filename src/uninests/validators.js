/* Common input validators */
export const validators = {
    isEmail: (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    isPhone: (phone) => /^\+?[0-9]{7,15}$/.test(phone),
    isEmpty: (str) => !str || str.trim() === "",
    isStrongPassword: (pw) =>
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(pw),
};
