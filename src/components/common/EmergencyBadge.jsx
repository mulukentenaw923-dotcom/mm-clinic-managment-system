export default function EmergencyBadge({ level = "Urgent" }) {
  return <span className={`emergency-badge ${level.toLowerCase()}`}>{level}</span>;
}
