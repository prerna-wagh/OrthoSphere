
import type { InputHTMLAttributes } from "react";
import "./Checkbox.css";

interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
}

const Checkbox = ({
  label,
  id,
  className = "",
  ...props
}: CheckboxProps) => {
  return (
    <label className="ui-checkbox-group" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        className={`ui-checkbox ${className}`}
        {...props}
      />

      <span>{label}</span>
    </label>
  );
};

export default Checkbox;
