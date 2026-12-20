import { useState } from "react";
import { Search } from "lucide-react";

export default function InjectionDressingPage() {
  const [completed, setCompleted] = useState([]);
  const patients = [
    { id: 1, name: "Amina Bello", matric: "LAW/21/0512", procedure: "Wound dressing", priority: "Routine" },
    { id: 2, name: "Peter Okoro", matric: "ENG/23/0884", procedure: "Tetanus injection", priority: "Urgent" },
  ];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Injection / Dressing</span><h1>Procedure queue</h1></div></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search patients..." /></label><b>{patients.length - completed.length} waiting</b></header>
        <div className="table-wrap"><table><thead><tr><th>Ticket</th><th>Patient</th><th>Procedure</th><th>Priority</th><th></th></tr></thead>
          <tbody>{patients.map((patient, index) => (
            <tr key={patient.id} className={completed.includes(patient.id) ? "completed-row" : ""}>
              <td><strong>C-{40 + index}</strong></td><td><strong>{patient.name}</strong><small>{patient.matric}</small></td><td>{patient.procedure}</td>
              <td><span className={`status ${patient.priority.toLowerCase()}`}>{patient.priority}</span></td>
              <td><button className="btn btn-small btn-outline" disabled={completed.includes(patient.id)} onClick={() => setCompleted([...completed, patient.id])}>{completed.includes(patient.id) ? "Completed" : "Complete"}</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );
}
