import { Download, Search } from "lucide-react";
import { Link } from "react-router-dom";

export default function OpdRegisterPage() {
  const rows = [
    ["OPD-551", "Maryam Ibrahim", "CSC/21/1045", "Malaria", "8 Dec 2026"],
    ["OPD-550", "John Samuel", "MTH/22/0381", "Routine check", "8 Dec 2026"],
  ];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Records</span><h1>OPD register</h1></div><div className="tab-links"><Link to="/records/visits">Visits</Link><Link className="active" to="/records/opd">OPD Register</Link><Link to="/records/referrals">Referrals</Link></div></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search register..." /></label><button className="btn btn-outline"><Download size={16} /> Export</button></header>
        <div className="table-wrap"><table><thead><tr><th>OPD No.</th><th>Patient</th><th>Matric No.</th><th>Diagnosis</th><th>Date</th></tr></thead><tbody>{rows.map((row) => <tr key={row[0]}>{row.map((cell, i) => <td key={i}>{i === 0 ? <strong>{cell}</strong> : cell}</td>)}</tr>)}</tbody></table></div>
      </section>
    </>
  );
}
