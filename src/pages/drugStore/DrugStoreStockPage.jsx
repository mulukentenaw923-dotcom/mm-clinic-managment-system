import { useState } from "react";
import { Search, TriangleAlert } from "lucide-react";

export default function DrugStoreStockPage() {
  const [query, setQuery] = useState("");
  const stock = [
    { name: "Amoxicillin 500mg", batch: "AMX-2408", quantity: 124, reorder: 50, expiry: "Apr 2027" },
    { name: "Paracetamol 500mg", batch: "PCM-2411", quantity: 18, reorder: 100, expiry: "Feb 2027" },
    { name: "Artemether/Lumefantrine", batch: "ALU-2405", quantity: 236, reorder: 80, expiry: "Nov 2026" },
  ];
  const filtered = stock.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Drug store</span><h1>Medicine stock</h1></div><button className="btn btn-primary">Add stock</button></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search medicines..." /></label><b>{filtered.length} items</b></header>
        <div className="table-wrap"><table><thead><tr><th>Medicine</th><th>Batch</th><th>Quantity</th><th>Reorder level</th><th>Expiry</th><th>Status</th></tr></thead>
          <tbody>{filtered.map((item) => (
            <tr key={item.batch}><td><strong>{item.name}</strong></td><td>{item.batch}</td><td>{item.quantity}</td><td>{item.reorder}</td><td>{item.expiry}</td>
              <td>{item.quantity < item.reorder ? <span className="stock-alert"><TriangleAlert size={14} /> Low stock</span> : <span className="status routine">In stock</span>}</td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
    </>
  );
}
