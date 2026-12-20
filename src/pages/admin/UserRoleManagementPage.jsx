<<<<<<< HEAD
import { useEffect, useState } from "react";
import { Plus, Search } from "lucide-react";
import Modal from "../../components/common/Modal";
import { createUser, getUsers, updateUser as updateUserRequest } from "../../api/userApi";

const roles = [
  "Admin",
  "Doctor",
  "Card Room",
  "Emergency",
  "Laboratory",
  "Injection / Dressing",
  "Dispensary",
  "Drug Store",
  "Student",
];

export default function UserRoleManagementPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savingUserId, setSavingUserId] = useState(null);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });

  useEffect(() => {
    getUsers()
      .then(({ data }) => {
        setUsers(data.users);
        setForm((current) => ({ ...current, role: roles[0] }));
      })
      .catch((requestError) => {
        setError(
          requestError.response?.data?.message ||
            "Unable to load users. Make sure you are signed in as an admin and the backend is running.",
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const openAddUser = () => {
    setError("");
    setForm({ name: "", email: "", password: "", role: roles[0] || "" });
    setIsModalOpen(true);
  };

  const submitNewUser = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const { data } = await createUser({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
      });
      setUsers((current) =>
        [...current, data.user].sort((a, b) => a.name.localeCompare(b.name)),
      );
      setIsModalOpen(false);
      setForm({ name: "", email: "", password: "", role: roles[0] || "" });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to create user. Check the form and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveUserUpdates = async (user, updates) => {
    setError("");
    setSavingUserId(user.id);
    try {
      const { data } = await updateUserRequest(user.id, updates);
      setUsers((current) =>
        current.map((item) => (item.id === user.id ? data.user : item)),
      );
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Unable to update user. Please try again.",
      );
    } finally {
      setSavingUserId(null);
    }
  };

  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Administration</span><h1>User & role management</h1></div><button className="btn btn-primary" onClick={openAddUser}><Plus size={16} /> Add user</button></div>
      <section className="panel">
        {error && <div className="form-error" role="alert">{error}</div>}
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input placeholder="Search users..." /></label><b>{users.length} users</b></header>
        <div className="table-wrap"><table><thead><tr><th>User</th><th>Role</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="4">Loading users...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan="4">No users found.</td></tr>
            ) : users.map((user) => {
              const status = user.isActive ? "Active" : "Inactive";
              return (
                <tr key={user.id}>
                  <td><strong>{user.name}</strong><small>{user.email}</small></td>
                  <td>
                    <select
                      value={user.role}
                      disabled={savingUserId === user.id}
                      onChange={(event) => saveUserUpdates(user, { role: event.target.value })}
                    >
                      {roles.map((role) => <option key={role}>{role}</option>)}
                    </select>
                  </td>
                  <td><span className={`status ${status.toLowerCase()}`}>{status}</span></td>
                  <td>
                    <button
                      className="btn btn-small btn-outline"
                      disabled={savingUserId === user.id}
                      onClick={() => saveUserUpdates(user, { isActive: !user.isActive })}
                    >
                      {user.isActive ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table></div>
      </section>
      <Modal
        open={isModalOpen}
        title="Add user"
        onClose={() => !isSubmitting && setIsModalOpen(false)}
        footer={
          <>
            <button className="btn btn-outline" type="button" onClick={() => setIsModalOpen(false)} disabled={isSubmitting}>Cancel</button>
            <button className="btn btn-primary" type="submit" form="create-user-form" disabled={isSubmitting}>
              {isSubmitting ? "Creating..." : "Create user"}
            </button>
          </>
        }
      >
        <form id="create-user-form" className="form-grid" onSubmit={submitNewUser}>
          {error && <div className="form-error span-2" role="alert">{error}</div>}
          <label>
            Full name
            <input
              required
              minLength="2"
              maxLength="120"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              maxLength="254"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            />
          </label>
          <label className="span-2">
            Temporary password
            <input
              required
              type="password"
              minLength="8"
              maxLength="72"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            />
          </label>
          <label className="span-2">
            Role
            <select
              required
              value={form.role}
              onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
            >
              {roles.map((role) => <option key={role}>{role}</option>)}
            </select>
          </label>
        </form>
      </Modal>
=======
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
>>>>>>> 6a0c6977ae348d2df85b2850f0d4ec8b4aea11bd
    </>
  );
}
