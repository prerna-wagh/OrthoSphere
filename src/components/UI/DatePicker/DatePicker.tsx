import type { InputHTMLAttributes } from "react";
import "./DatePicker.css";

interface DatePickerProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const DatePicker = ({
  label,
  id,
  className = "",
  ...props
}: DatePickerProps) => {
  return (
    <div className="ui-date-group">
      <label htmlFor={id}>{label}</label>

      <input
        type="date"
        id={id}
        className={`ui-date ${className}`}
        {...props}
      />
    </div>
  );
};

export default DatePicker;