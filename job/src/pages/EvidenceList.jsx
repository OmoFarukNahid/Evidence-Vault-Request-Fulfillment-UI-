import { useEffect, useState } from "preact/hooks";
import { route } from "preact-router";
import { evidenceData } from "../data/evidence";
import Table from "../components/Table";
import StatusChip from "../components/StatusChip";

export default function EvidenceList() {
  const params = new URLSearchParams(window.location.search);

  const [search, setSearch] = useState(params.get("search") || "");
  const [type, setType] = useState(params.get("type") || "");
  const [status, setStatus] = useState(params.get("status") || "");
  const [expiry, setExpiry] = useState(params.get("expiry") || "all");
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    const p = new URLSearchParams();
    if (search) p.set("search", search);
    if (type) p.set("type", type);
    if (status) p.set("status", status);
    if (expiry !== "all") p.set("expiry", expiry);
    route(`/?${p.toString()}`, true);
  }, [search, type, status, expiry]);

  const filteredData = evidenceData.filter(doc => {
    const matchSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchType = type ? doc.type === type : true;
    const matchStatus = status ? doc.status === status : true;

    let matchExpiry = true;
    if (expiry === "expired") matchExpiry = doc.status === "Expired";
    if (expiry === "soon") matchExpiry = doc.status === "Expiring Soon";

    return matchSearch && matchType && matchStatus && matchExpiry;
  });

  const toggleSelect = (id) => {
    setSelected(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div>
      <h1 class="text-xl font-semibold mb-4">Evidence Vault</h1>

      {/* Filters */}
      <div class="grid grid-cols-4 gap-3 mb-4">
        <input
          class="border p-2 rounded"
          placeholder="Search document"
          value={search}
          onInput={e => setSearch(e.target.value)}
        />

        <select class="border p-2 rounded" value={type} onChange={e => setType(e.target.value)}>
          <option value="">All Types</option>
          <option value="Certificate">Certificate</option>
          <option value="License">License</option>
          <option value="Audit">Audit</option>
        </select>

        <select class="border p-2 rounded" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="Valid">Valid</option>
          <option value="Expired">Expired</option>
          <option value="Expiring Soon">Expiring Soon</option>
        </select>

        <select class="border p-2 rounded" value={expiry} onChange={e => setExpiry(e.target.value)}>
          <option value="all">All Expiry</option>
          <option value="expired">Expired</option>
          <option value="soon">Expiring Soon</option>
        </select>
      </div>

      <div class="flex justify-end mb-2">
        <button class="bg-blue-600 text-white px-3 py-1 rounded">
          Add to Pack ({selected.length})
        </button>
      </div>

      <Table
        columns={[
          "", "Doc Name", "Doc Type", "Status",
          "Expiry", "Versions", "Last Updated", "Actions"
        ]}
        data={filteredData}
        renderRow={(doc) => (
          <tr key={doc.id} class="border-b hover:bg-gray-50">
            <td class="p-2">
              <input
                type="checkbox"
                checked={selected.includes(doc.id)}
                onChange={() => toggleSelect(doc.id)}
              />
            </td>
            <td class="p-2">{doc.name}</td>
            <td class="p-2">{doc.type}</td>
            <td class="p-2"><StatusChip status={doc.status} /></td>
            <td class="p-2">{doc.expiryDate}</td>
            <td class="p-2">{doc.versions.length}</td>
            <td class="p-2">{doc.lastUpdated}</td>
            <td class="p-2">
              <button
                class="text-blue-600"
                onClick={() => route(`/evidence/${doc.id}`)}
              >
                View
              </button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}
