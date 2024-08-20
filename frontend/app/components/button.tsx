import React from "react";

interface ButtonProps {
  className?: string;
  Icon?: React.ElementType;
  onClick?: () => void;
  text?: string;
}

export const Button: React.FC<ButtonProps> = ({
  className = "",
  Icon,
  onClick,
  text,
}) => {
  return (
    <button className={`btn ${className}`} onClick={onClick}>
      {Icon && <Icon />}
      {text}
    </button>
  );
};
