import "./StatusBadge.css";

interface StatusBadgeProps {
  status: string;
  className?: string;
}

const StatusBadge = ({ status, className = "" }: StatusBadgeProps) => {
  const statusClass = status.toLowerCase().replace(/\s+/g, "-");

  return (
    <span className={`ui-status-badge ui-status-${statusClass} ${className}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
