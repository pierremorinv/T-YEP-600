//Label custom component
import classnames from "classnames";
import React from "react";

// ------------------- Label component props ----------------------------------------------
interface LabelProps {
  children: React.ReactNode;
  color?: string;
  icon?: React.ReactNode;
  rounded?: boolean;
  transparent?: boolean;
  transparentColor?: string;
  border?: boolean;
  borderColor?: string;
}

const Label: React.FC<LabelProps> = ({
  children,
  color,
  icon,
  rounded = false,
  transparent = false,
  transparentColor = "transparent",
  border = false,
  borderColor = "transparent",
}) => {
  const classes = classnames("label", {
    "label--primary": color === "primary",
    "label--secondary": color === "secondary",
    "label--tertiary": color === "tertiary",
    "label--quaternary": color === "quaternary",
    "label--rounded": rounded,
    "label--transparent": transparent,
    "label--transparent-primary": transparentColor === "primary",
    "label--transparent-secondary": transparentColor === "secondary",
    "label--transparent-tertiary": transparentColor === "tertiary",
    "label--transparent-quaternary": transparentColor === "quaternary",
    "label--border": border,
    "label--border-primary": borderColor === "primary",
    "label--border-secondary": borderColor === "secondary",
    "label--border-tertiary": borderColor === "tertiary",
    "label--border-quaternary": borderColor === "quaternary",
  });

  const textClasses = classnames("label__text", {
    "label__text--black": transparent, // black text otherwise
  });

  const iconClasses = classnames("label__icon", {
    "label__icon--primary": color === "primary",
    "label__icon--secondary": color === "secondary",
    "label__icon--tertiary": color === "tertiary",
    "label__icon--quaternary": color === "quaternary",
    "label__icon--black": transparent, // black text otherwise
  });

  return (
    <div className={classes}>
      {icon && <div className={iconClasses}>{icon}</div>}
      <p className={textClasses}>{children}</p>
    </div>
  );
};

export default Label;
