import type { TextareaHTMLAttributes } from "react";
import "./TextArea.css";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
}

const TextArea = ({ label, id, className = "", ...props }: TextAreaProps) => {
  return (
    <div className="ui-textarea-group">
      <label htmlFor={id}>{label}</label>

      <textarea id={id} className={`ui-textarea ${className}`} {...props} />
    </div>
  );
};

export default TextArea;
