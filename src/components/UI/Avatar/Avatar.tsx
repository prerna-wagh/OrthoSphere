import "./Avatar.css";

interface AvatarProps {
  name: string;
  size?: "small" | "medium" | "large";
  className?: string;
}

const Avatar = ({ name, size = "medium", className = "" }: AvatarProps) => {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={className || `ui-avatar ui-avatar-${size}`}>{initials}</div>
  );
};

export default Avatar;
