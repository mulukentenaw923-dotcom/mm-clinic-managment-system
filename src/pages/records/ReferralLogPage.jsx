import { Link } from "react-router-dom";

export default function ReferralLogPage() {
  const referrals = [
    { id: "REF-88", patient: "Fatima Musa", destination: "Federal Medical Centre Yola", reason: "Severe abdominal pain", status: "Referred" },
  ];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Records</span><h1>Referral log</h1></div><div className="tab-links"><Link to="/records/visits">Visits</Link><Link to="/records/opd">OPD Register</Link><Link className="active" to="/records/referrals">Referrals</Link></div></div>
      <section className="panel"><header className="table-toolbar"><b>{referrals.length} referrals</b><button className="btn btn-primary">New referral</button></header>
        <div className="table-wrap"><table><thead><tr><th>Referral</th><th>Patient</th><th>Destination</th><th>Reason</th><th>Status</th></tr></thead><tbody>{referrals.map((row) => <tr key={row.id}><td><strong>{row.id}</strong></td><td>{row.patient}</td><td>{row.destination}</td><td>{row.reason}</td><td><span className="status urgent">{row.status}</span></td></tr>)}</tbody></table></div>
      </section>
    </>
  );
}
