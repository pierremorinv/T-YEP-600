import { useState } from "react";

export const Input = () => {
  const [isValid, setIsValid] = useState(true);

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setIsValid(value.trim() !== "");
  };

  return (
    <div>
      <form>
        <input
          className={`input ${!isValid ? "input__error" : ""}`}
          type="email"
          placeholder="Enter your email"
          required
          onChange={handleInputChange}
          style={{ background: isValid ? "white" : "#ffcccc" }}
        />
      </form>
    </div>
  );
};
