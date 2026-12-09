import QueueTicketCard from "./QueueTicketCard";

export default function QueueBoard({ title, tickets, onCall }) {
  return (
    <section className="panel queue-panel">
      <header className="panel-header">
        <div><span className="eyebrow">{title}</span><h2>{tickets.length} waiting</h2></div>
      </header>
      <div className="queue-list">
        {tickets.map((ticket) => (
          <QueueTicketCard key={ticket.id} ticket={ticket} onCall={onCall} />
        ))}
        {!tickets.length && <p className="empty-state">The queue is empty.</p>}
      </div>
    </section>
  );
}
