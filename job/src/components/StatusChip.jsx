export default function StatusChip({ status }) {
  const colors = {
    Valid: "bg-green-100 text-green-700",
    Expired: "bg-red-100 text-red-700",
    "Expiring Soon": "bg-yellow-100 text-yellow-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Fulfilled: "bg-green-100 text-green-700"
  };

  return (
    <span class={`px-2 py-1 text-xs rounded ${colors[status] || "bg-gray-100"}`}>
      {status}
    </span>
  );
}
