export const CheckValidate = (Name, email, password, isSignUp) => {
    // Validate name ONLY during Sign Up
    if (isSignUp) {
        const validateName =
            /^[A-Z][a-zA-Z]+(?:[ '-][A-Z][a-zA-Z]+)*$/.test(Name);

        if (!validateName) return "Re-enter Your Name";
    }

    const validateEmail =
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

    const validatePassword =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/.test(password);

    if (!validateEmail) return "Check your Email";
    if (!validatePassword) return "Check your Password";

    return null;
};