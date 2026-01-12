import { useState } from "preact/hooks";
import { requestData } from "../data/requests";
import Modal from "../components/Modal";
import StatusChip from "../components/StatusChip";

export default function BuyerRequests() {
  const [requests, setRequests] = useState(requestData);
  const [active, setActive] = useState(null);

  const fulfill = () => {
    setRequests(prev =>
      prev.map(r =>
        r.id === active ? { ...r, status: "Fulfilled" } : r
      )
    );
    setActive(null);
  };

  return (
    <div>
      <h1 class="text-xl font-semibold mb-4">Buyer Requests</h1>

      <table class="w-full border bg-white">
        <thead class="bg-gray-100">
          <tr>
            <th class="p-2 text-left">Document</th>
            <th class="p-2 text-left">Due Date</th>
            <th class="p-2 text-left">Status</th>
            <th class="p-2 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(req => (
            <tr key={req.id} class="border-t">
              <td class="p-2">{req.docType}</td>
              <td class="p-2">{req.dueDate}</td>
              <td class="p-2"><StatusChip status={req.status} /></td>
              <td class="p-2">
                {req.status === "Pending" && (
                  <button
                    class="text-blue-600"
                    onClick={() => setActive(req.id)}
                  >
                    Fulfill
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal
        title="Fulfill Request"
        isOpen={!!active}
        onClose={() => setActive(null)}
      >
        <p class="mb-3 text-sm font-medium">Choose fulfillment method:</p>

        <div class="border p-2 mb-3 rounded text-sm">
          • Use existing evidence from vault<br />
          • Or create new evidence (mock)
        </div>
        <button
          class="bg-blue-600 text-white px-3 py-1 rounded w-full"
          onClick={fulfill}
        >
          Mark as Fulfilled
        </button>
      </Modal>
    </div>
  );
}
