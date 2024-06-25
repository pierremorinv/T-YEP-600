import { useState } from "react";
import { Field } from "@ark-ui/react";

interface InputProps {
  mode: "text" | "email" | "telephone";
  label: string;
  placeholder?: string;
}

export const Input = ({ mode, label, placeholder }: InputProps) => {
  const [isValid, setIsValid] = useState(true);
  const [inputValue, setInputValue] = useState("");

  const validationRegex = {
    email: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
    telephone: /^\+?(\d.*){3,}$/,
    text: /^.*$/,
  };
  const validateInput = (value: string) => {
    if (mode === "email" || mode === "telephone") {
      return validationRegex[mode].test(value);
    }
    return true;
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setInputValue(value);
    setIsValid(validateInput(value));
  };

  const inputType =
    mode === "email" ? "email" : mode === "telephone" ? "tel" : "text";

  const errorMessage = {
    email: "Please enter a valid email address.",
    telephone: "Please enter a valid telephone number.",
    text: "Please enter a valid value.",
  };
  const successMessage = {
    email: "Great! Your email address is valid.",
    telephone: "Great! Your telephone number is valid.",
    text: "Great! Your value is valid.",
  };

  return (
    <Field.Root className="field">
      <Field.Label className="field__label">{label}</Field.Label>
      <Field.Input
        className={`field__input ${!isValid ? "field__input--error" : ""}`}
        type={inputType}
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
        required
      />
      {!isValid && (
        <Field.ErrorText className="field__error">
          {errorMessage[mode]}
        </Field.ErrorText>
      )}
      {isValid && inputValue && (
        <Field.HelperText className="field__success">
          {successMessage[mode]}
        </Field.HelperText>
      )}
    </Field.Root>
  );
};
