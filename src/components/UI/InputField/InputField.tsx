
import type { InputHTMLAttributes } from "react";
import "./InputField.css";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const InputField = ({
  label,
  id,
  className = "",
  ...props
}: InputFieldProps) => {
  return (
    <div className="ui-input-group">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        className={`ui-input ${className}`}
        {...props}
      />
    </div>
  );
};

export default InputField;
