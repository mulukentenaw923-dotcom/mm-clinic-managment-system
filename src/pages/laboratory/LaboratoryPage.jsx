import { useState } from "react";
import { Search } from "lucide-react";

const initialRequests = [
  { id: "LAB-124", patient: "Maryam Ibrahim", test: "Full blood count", priority: "Routine", status: "Collected" },
  { id: "LAB-125", patient: "John Samuel", test: "Malaria parasite", priority: "Routine", status: "Pending" },
  { id: "LAB-126", patient: "Fatima Musa", test: "Urinalysis", priority: "Urgent", status: "Result ready" },
];

export default function LaboratoryPage() {
  const [requests, setRequests] = useState(initialRequests);
  const [query, setQuery] = useState("");
  const filtered = requests.filter((item) => `${item.patient} ${item.test} ${item.id}`.toLowerCase().includes(query.toLowerCase()));
  const updateStatus = (id, status) => setRequests((items) => items.map((item) => item.id === id ? { ...item, status } : item));
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Laboratory</span><h1>Test requests</h1></div></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search requests..." /></label><b>{filtered.length} requests</b></header>
        <div className="table-wrap"><table>
          <thead><tr><th>Request</th><th>Patient</th><th>Test</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{filtered.map((item) => (
            <tr key={item.id}>
              <td><strong>{item.id}</strong></td><td>{item.patient}</td><td>{item.test}</td>
              <td><span className={`status ${item.priority.toLowerCase()}`}>{item.priority}</span></td>
              <td><span className={`status ${item.status.toLowerCase().replace(" ", "-")}`}>{item.status}</span></td>
              <td><select value={item.status} onChange={(e) => updateStatus(item.id, e.target.value)}><option>Pending</option><option>Collected</option><option>In analysis</option><option>Result ready</option></select></td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );
}
