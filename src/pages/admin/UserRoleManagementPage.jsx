import { useState } from "react";
import { Plus, Search } from "lucide-react";

const roles = [
  "Admin",
  "Clinic Head",
  "Card Room",
  "Emergency",
  "Laboratory",
  "Injection & Dressing",
  "Dispensary",
  "Drug Store",
  "Records",
];

export default function UserRoleManagementPage() {
  const [users, setUsers] = useState([
    { id: 1, name: "Aisha Bello", email: "aisha@mau.edu.ng", role: "Admin", status: "Active" },
    { id: 2, name: "Umar Audu", email: "umar@mau.edu.ng", role: "Card Room", status: "Active" },
    { id: 3, name: "Gloria Moses", email: "gloria@mau.edu.ng", role: "Laboratory", status: "Inactive" },
  ]);
  const toggle = (id) => setUsers((items) => items.map((item) => item.id === id ? { ...item, status: item.status === "Active" ? "Inactive" : "Active" } : item));
  const updateRole = (id, role) =>
    setUsers((items) =>
      items.map((item) => (item.id === id ? { ...item, role } : item)),
    );

  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Administration</span><h1>User & role management</h1></div><button className="btn btn-primary"><Plus size={16} /> Add user</button></div>
      <section className="panel">
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search users..." /></label><b>{users.length} users</b></header>
        <div className="table-wrap"><table><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>{users.map((user) => <tr key={user.id}><td><strong>{user.name}</strong><small>{user.email}</small></td><td><select value={user.role} onChange={(event) => updateRole(user.id, event.target.value)}>{roles.map((role) => <option key={role}>{role}</option>)}</select></td><td><span className={`status ${user.status.toLowerCase()}`}>{user.status}</span></td><td><button className="btn btn-small btn-outline" onClick={() => toggle(user.id)}>{user.status === "Active" ? "Deactivate" : "Activate"}</button></td></tr>)}</tbody>
        </table></div>
      </section>
    </>
  );
}
