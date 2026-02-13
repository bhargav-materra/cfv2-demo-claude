export default function StatusBadge({ status }) {
  const label = status.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  return <span className={`badge ${status}`}>{label}</span>;
}
