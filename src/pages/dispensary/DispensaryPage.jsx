import { useState } from "react";
import { Search } from "lucide-react";

export default function DispensaryPage() {
  const [dispensed, setDispensed] = useState([]);
  const prescriptions = [
    { id: "RX-3021", patient: "Maryam Ibrahim", medicine: "Amoxicillin 500mg · 21 capsules", prescriber: "Dr. Ade" },
    { id: "RX-3022", patient: "John Samuel", medicine: "Artemether/Lumefantrine · 24 tablets", prescriber: "Dr. Musa" },
  ];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Dispensary</span><h1>Prescriptions</h1></div></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search prescription or patient..." /></label></header>
        <div className="prescription-list">{prescriptions.map((item) => (
          <article className="prescription-card" key={item.id}>
            <div className="rx-id">{item.id}</div><div><strong>{item.patient}</strong><span>{item.medicine}</span><small>Prescribed by {item.prescriber}</small></div>
            <button className="btn btn-small btn-primary" disabled={dispensed.includes(item.id)} onClick={() => setDispensed([...dispensed, item.id])}>{dispensed.includes(item.id) ? "Dispensed" : "Dispense"}</button>
          </article>
        ))}</div>
      </section>
    </>
  );
}
