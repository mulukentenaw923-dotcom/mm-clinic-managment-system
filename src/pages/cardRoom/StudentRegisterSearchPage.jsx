import { useState } from "react";
import { Search, UserRound, CheckCircle2 } from "lucide-react";

const students = [
  { name: "Maryam Ibrahim", matric: "CSC/21/1045", department: "Computer Science", level: "400", phone: "0803 456 7821" },
  { name: "John Samuel", matric: "MTH/22/0381", department: "Mathematics", level: "300", phone: "0806 224 9012" },
];

export default function StudentRegisterSearchPage() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);
  const results = query
    ? students.filter((student) =>
        `${student.name} ${student.matric}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      )
    : students;
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Card room</span><h1>Student registration</h1></div></div>
      {selected && <div className="success-banner"><CheckCircle2 size={18} /><span>Visit registered for <strong>{selected.name}</strong></span></div>}
      <div className="split-layout">
        <section className="panel">
          <header className="panel-header"><div><span className="eyebrow">Find student</span><h2>Search register</h2></div></header>
          <label className="search-field"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Name or matriculation number" /></label>
          <div className="student-results">
            {results.map((student) => (
              <button key={student.matric} className={selected?.matric === student.matric ? "student-row selected" : "student-row"} onClick={() => setSelected(student)}>
                <div className="patient-avatar"><UserRound size={20} /></div>
                <div><strong>{student.name}</strong><span>{student.matric}</span></div>
                <small>{student.department}</small>
              </button>
            ))}
          </div>
        </section>
        <section className="panel">
          <header className="panel-header"><div><span className="eyebrow">Selected student</span><h2>Visit details</h2></div></header>
          {selected ? (
            <div className="student-detail">
              <div className="student-profile"><div className="patient-avatar large"><UserRound size={28} /></div><div><strong>{selected.name}</strong><span>{selected.matric}</span></div></div>
              <dl><dt>Department</dt><dd>{selected.department}</dd><dt>Level</dt><dd>{selected.level} Level</dd><dt>Phone</dt><dd>{selected.phone}</dd></dl>
              <label>Complaint<textarea rows="4" defaultValue="" placeholder="Describe the patient's complaint" /></label>
              <button className="btn btn-primary" onClick={() => setSelected({ ...selected })}>Register visit & create ticket</button>
            </div>
          ) : <div className="empty-state">Select a student to begin.</div>}
        </section>
      </div>
    </>
  );
}
