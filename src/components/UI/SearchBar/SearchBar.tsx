import type { InputHTMLAttributes } from "react";
import "./SearchBar.css";

interface SearchBarProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> {
  placeholder?: string;
}

const SearchBar = ({
  placeholder = "Search...",
  className = "",
  ...props
}: SearchBarProps) => {
  return (
    <div className="ui-search-bar">
      <span className="ui-search-icon">⌕</span>

      <input
        type="search"
        className={`ui-search-input ${className}`}
        placeholder={placeholder}
        {...props}
      />
    </div>
  );
};

export default SearchBar;
