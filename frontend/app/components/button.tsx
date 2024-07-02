import React from "react";

interface ButtonProps {
  className?: string;
  Icon?: React.ElementType;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  className = "",
  Icon,
  onClick,
}) => {
  return (
    <button className={`btn ${className}`} onClick={onClick}>
      {Icon && <Icon />}
    </button>
  );
};
