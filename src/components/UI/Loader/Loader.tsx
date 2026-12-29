import "./Loader.css";

interface LoaderProps {
  message?: string;
  size?: "small" | "medium" | "large";
}

const Loader = ({ message = "Loading...", size = "medium" }: LoaderProps) => {
  return (
    <div className="ui-loader-container">
      <div className={`ui-loader ui-loader-${size}`}></div>

      {message && <p className="ui-loader-message">{message}</p>}
    </div>
  );
};

export default Loader;
