import { useEffect, useState } from "react";
import React from "react";
import { Field } from "@ark-ui/react";
React.useLayoutEffect = React.useEffect;

// Props interface
interface InputProps {
  mode: "text" | "email" | "telephone" | "password" | "number";
  label: string;
  placeholder?: string;
  className?: string;
  goal?: "login" | "signup" | "contact" | "text";
  onValidationChange: (isValid: boolean) => void;
  onInputChange: (value: string) => void;
  value?: string;
}

export const Input = ({
  mode,
  label,
  placeholder,
  goal,
  onValidationChange,
  onInputChange,
  value,
}: InputProps) => {
  // State for input value
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    setInputValue(value || "");
  }, [value]);

  // Validation regex for different modes
  const validateInput = (value: string) => {
    const validationRegex = {
      email: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      telephone: /^\+?(\d.*){3,}$/,
      text: /^.*$/,
      password: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
      number: /^\d+$/,
    };
    return validationRegex[mode].test(value);
  };

  // Handle input change
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setInputValue(value);
    const isValid = validateInput(value);
    onValidationChange(isValid);
    onInputChange(value); // Call the onInputChange function
  };

  // Determine the input type
  const inputType =
    mode === "password"
      ? "password"
      : mode === "email"
      ? "email"
      : mode === "telephone"
      ? "tel"
      : mode === "number"
      ? "number"
      : "text";

  // Error and success messages
  const errorMessage = {
    email: "Please enter a valid email address.",
    telephone: "Please enter a valid telephone number.",
    text: "Please enter a valid value.",
    password: "Please enter a valid password.",
    number: "Please enter a valid number.",
  };

  const successMessage = {
    email: "Great! Your email address is valid.",
    telephone: "Great! Your telephone number is valid.",
    text: "Great! Your value is valid.",
    password: "Great! Your password is valid.",
    number: "Great! Your number is valid.",
  };

  return (
    <Field.Root className="field">
      <Field.Label className="field__label title-m ">{label}</Field.Label>
      <Field.Input
        className={`field__input ${
          inputValue === null ||
          inputValue === undefined ||
          inputValue === "" ||
          goal === "login"
            ? ""
            : validateInput(inputValue)
            ? "field__input__success"
            : "field__input__error"
        }`}
        type={inputType}
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder}
        required
      />
      {inputValue &&
        inputValue !== "" &&
        !validateInput(inputValue) &&
        goal === "signup" && (
          <Field.HelperText className="field__error">
            {errorMessage[mode]}
          </Field.HelperText>
        )}
      {inputValue &&
        inputValue !== "" &&
        validateInput(inputValue) &&
        goal === "signup" && (
          <Field.HelperText className="field__success">
            {successMessage[mode]}
          </Field.HelperText>
        )}
    </Field.Root>
  );
};
