import { useEffect, useState } from "react";
import { Plus, Search, TriangleAlert } from "lucide-react";
import Modal from "../../components/common/Modal";
import { addDrugStoreStock, getDrugStoreStock } from "../../api/drugStoreApi";

const emptyForm = {
  name: "",
  batchNumber: "",
  quantity: "",
  reorderLevel: "",
  expiryDate: "",
};

const formatExpiryDate = (date) =>
  date
    ? new Intl.DateTimeFormat(undefined, { month: "short", year: "numeric" })
        .format(new Date(`${date}T00:00:00`))
    : "Not set";

export default function DrugStoreStockPage() {
  const [query, setQuery] = useState("");
  const [stock, setStock] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    getDrugStoreStock()
      .then(({ data }) => setStock(data.stock))
      .catch((error) => {
        setLoadError(
          error.response?.data?.message ||
            "Unable to load medicine stock. Check that the backend is running.",
        );
      })
      .finally(() => setIsLoading(false));
  }, []);

  const filtered = stock.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()),
  );

  const openAddStock = () => {
    setForm(emptyForm);
    setSubmitError("");
    setIsModalOpen(true);
  };

  const submitStock = async (event) => {
    event.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);
    try {
      const { data } = await addDrugStoreStock({
        name: form.name.trim(),
        batchNumber: form.batchNumber.trim(),
        quantity: Number(form.quantity),
        reorderLevel: Number(form.reorderLevel),
        expiryDate: form.expiryDate,
      });
      setStock((items) =>
        [...items, data.item].sort((a, b) => a.name.localeCompare(b.name)),
      );
      setIsModalOpen(false);
      setForm(emptyForm);
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Unable to add stock. Check the form and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-heading">
        <div><span className="eyebrow">Drug store</span><h1>Medicine stock</h1></div>
        <button className="btn btn-primary" type="button" onClick={openAddStock}>
          <Plus size={16} /> Add stock
        </button>
      </div>
      <section className="panel">
        {loadError && <div className="form-error" role="alert">{loadError}</div>}
        <header className="table-toolbar"><label className="search-field"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search medicines..." /></label><b>{filtered.length} items</b></header>
        <div className="table-wrap"><table><thead><tr><th>Medicine</th><th>Batch</th><th>Quantity</th><th>Reorder level</th><th>Expiry</th><th>Status</th></tr></thead>
          <tbody>{isLoading ? (
            <tr><td colSpan="6">Loading stock...</td></tr>
          ) : filtered.length === 0 ? (
            <tr><td colSpan="6">No stock items found.</td></tr>
          ) : filtered.map((item) => (
            <tr key={item.id}><td><strong>{item.name}</strong></td><td>{item.batchNumber}</td><td>{item.quantity}</td><td>{item.reorderLevel}</td><td>{formatExpiryDate(item.expiryDate)}</td>
              <td>{item.quantity < item.reorderLevel ? <span className="stock-alert"><TriangleAlert size={14} /> Low stock</span> : <span className="status routine">In stock</span>}</td>
            </tr>
          ))}</tbody>
        </table></div>
      </section>
      <Modal
        open={isModalOpen}
        title="Add medicine stock"
        onClose={() => !isSubmitting && setIsModalOpen(false)}
        footer={
          <>
            <button
              className="btn btn-outline"
              type="button"
              onClick={() => setIsModalOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              className="btn btn-primary"
              type="submit"
              form="add-stock-form"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Adding..." : "Add stock"}
            </button>
          </>
        }
      >
        <form id="add-stock-form" className="form-grid" onSubmit={submitStock}>
          {submitError && <div className="form-error span-2" role="alert">{submitError}</div>}
          <label className="span-2">
            Medicine name
            <input
              required
              maxLength="160"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            />
          </label>
          <label>
            Batch
            <input
              required
              maxLength="80"
              value={form.batchNumber}
              onChange={(event) => setForm((current) => ({ ...current, batchNumber: event.target.value }))}
            />
          </label>
          <label>
            Quantity
            <input
              required
              type="number"
              min="1"
              step="1"
              value={form.quantity}
              onChange={(event) => setForm((current) => ({ ...current, quantity: event.target.value }))}
            />
          </label>
          <label>
            Reorder level
            <input
              required
              type="number"
              min="0"
              step="1"
              value={form.reorderLevel}
              onChange={(event) => setForm((current) => ({ ...current, reorderLevel: event.target.value }))}
            />
          </label>
          <label>
            Expiry date
            <input
              required
              type="date"
              value={form.expiryDate}
              onChange={(event) => setForm((current) => ({ ...current, expiryDate: event.target.value }))}
            />
          </label>
        </form>
      </Modal>
    </>
  );
}
