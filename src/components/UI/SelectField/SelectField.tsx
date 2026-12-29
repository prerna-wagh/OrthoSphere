import type { SelectHTMLAttributes } from "react";
import "./SelectField.css";

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: {
    label: string;
    value: string;
  }[];
}

const SelectField = ({
  label,
  id,
  options,
  className = "",
  ...props
}: SelectFieldProps) => {
  return (
    <div className="ui-select-group">
      <label htmlFor={id}>
        {label}
        {props.required && <span className="required">*</span>}
      </label>

      <select id={id} className={`ui-select ${className}`} size={1} {...props}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
