import { useState } from "react";
import React from "react";
import { Field } from "@ark-ui/react";
React.useLayoutEffect = React.useEffect;

// props interface
interface InputProps {
  mode: "text" | "email" | "telephone" | "password";
  label: string;
  placeholder?: string;
  className?: string;
  goal?: "login" | "signup" | "contact" | "text";
  onValidationChange: (isValid: boolean) => void;
}

export const Input = ({
  mode,
  label,
  placeholder,
  goal,
  onValidationChange,
}: InputProps) => {
  //------------------------------------ STATE Input value ------------------------------------ //
  const [inputValue, setInputValue] = useState("");

  // ------------------------------------ Regex ------------------------------------ //
  const validateInput = (value: string) => {
    const validationRegex = {
      email: /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      telephone: /^\+?(\d.*){3,}$/,
      text: /^.*$/,
      password: /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/,
    };
    return validationRegex[mode].test(value);
  };

  // ------------------------------------ Handle Input Change ------------------------------------ //
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setInputValue(value);
    const isValid = validateInput(value);
    onValidationChange(isValid);
  };

  // --------------------------------  types of input ------------------------------------ //
  const inputType =
    mode === "password"
      ? "password"
      : mode === "email"
      ? "email"
      : mode === "telephone"
      ? "tel"
      : "text";

  const errorMessage = {
    email: "Please enter a valid email address.",
    telephone: "Please enter a valid telephone number.",
    text: "Please enter a valid value.",
    password: "Please enter a valid password.",
  };

  const successMessage = {
    email: "Great! Your email address is valid.",
    telephone: "Great! Your telephone number is valid.",
    text: "Great! Your value is valid.",
    password: "Great! Your password is valid.",
  };

  return (
    <Field.Root className="field">
      <Field.Label className="field__label text">{label}</Field.Label>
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
