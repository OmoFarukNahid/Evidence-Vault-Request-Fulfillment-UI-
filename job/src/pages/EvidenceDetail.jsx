import { useState } from "preact/hooks";
import { route } from "preact-router";
import { evidenceData } from "../data/evidence";
import Modal from "../components/Modal";
import StatusChip from "../components/StatusChip";

export default function EvidenceDetail({ id }) {
  const document = evidenceData.find(d => d.id === id);
  const [versions, setVersions] = useState(document.versions);
  const [open, setOpen] = useState(false);
  const [notes, setNotes] = useState("");

  const addVersion = () => {
    if (!notes) return;

    setVersions(prev => [
      ...prev,
      {
        id: `v${prev.length + 1}`,
        uploadedAt: new Date().toISOString().split("T")[0],
        uploadedBy: "User",
        notes,
        fileSize: "1.0 MB"
      }
    ]);

    setNotes("");
    setOpen(false);
  };

  return (
    <div>
      <button class="text-blue-600 mb-3" onClick={() => route("/")}>← Back</button>

      <h1 class="text-xl font-semibold">{document.name}</h1>
      <div class="flex gap-4 my-2 text-sm">
        <span>Type: {document.type}</span>
        <span>Expiry: {document.expiryDate}</span>
        <StatusChip status={document.status} />
      </div>

      <div class="flex justify-between items-center mt-6 mb-2">
        <h2 class="font-semibold">Versions</h2>
        <button
          class="bg-blue-600 text-white px-3 py-1 rounded"
          onClick={() => setOpen(true)}
        >
          Upload New Version
        </button>
      </div>

      <table class="w-full border bg-white">
        <thead class="bg-gray-100">
          <tr>
            <th class="p-2 text-left">Version</th>
            <th class="p-2 text-left">Date</th>
            <th class="p-2 text-left">Uploader</th>
            <th class="p-2 text-left">Notes</th>
            <th class="p-2 text-left">Size</th>
          </tr>
        </thead>
        <tbody>
          {versions.map(v => (
            <tr key={v.id} class="border-t">
              <td class="p-2">{v.id}</td>
              <td class="p-2">{v.uploadedAt}</td>
              <td class="p-2">{v.uploadedBy}</td>
              <td class="p-2">{v.notes}</td>
              <td class="p-2">{v.fileSize}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <Modal title="Upload New Version" isOpen={open} onClose={() => setOpen(false)}>
  <textarea
    class="border w-full p-2 mb-3"
    placeholder="Notes (required)"
    value={notes}
    onInput={e => setNotes(e.target.value)}
  />

  <input
    type="date"
    class="border w-full p-2 mb-3"
    placeholder="Expiry date (optional)"
  />

  <input
    type="file"
    class="border w-full p-2 mb-3"
  />

  <button
    class="bg-blue-600 text-white px-3 py-1 rounded w-full"
    onClick={addVersion}
  >
    Save
  </button>
</Modal>

    </div>
  );
}
