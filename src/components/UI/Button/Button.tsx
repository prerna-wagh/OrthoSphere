import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

const Button = ({
  children,
  variant,
  className = "",
  ...props
}: ButtonProps) => {
  return (
    <button
      className={`ui-button ${variant ? `ui-button-${variant}` : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;