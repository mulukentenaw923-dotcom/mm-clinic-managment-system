import { Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function VisitRecordsPage() {
  const visits = [
    { id: "VIS-2041", patient: "Maryam Ibrahim", date: "8 Dec 2026", department: "Card Room", status: "In progress" },
    { id: "VIS-2040", patient: "John Samuel", date: "8 Dec 2026", department: "Dispensary", status: "Completed" },
    { id: "VIS-2039", patient: "Fatima Musa", date: "7 Dec 2026", department: "Emergency", status: "Completed" },
  ];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Records</span><h1>Visit records</h1></div><div className="tab-links"><Link className="active" to="/records/visits">Visits</Link><Link to="/records/opd">OPD Register</Link><Link to="/records/referrals">Referrals</Link></div></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search visits..." /></label><b>{visits.length} records</b></header>
        <div className="table-wrap"><table><thead><tr><th>Visit ID</th><th>Patient</th><th>Date</th><th>Department</th><th>Status</th></tr></thead>
          <tbody>{visits.map((visit) => <tr key={visit.id}><td><strong>{visit.id}</strong></td><td>{visit.patient}</td><td>{visit.date}</td><td>{visit.department}</td><td><span className={`status ${visit.status.toLowerCase().replace(" ", "-")}`}>{visit.status}</span></td></tr>)}</tbody>
        </table></div>
      </section>
    </>
  );
}
