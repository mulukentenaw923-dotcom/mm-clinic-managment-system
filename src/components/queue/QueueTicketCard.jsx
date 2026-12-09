import { Clock3, UserRound } from "lucide-react";

export default function QueueTicketCard({ ticket, onCall }) {
  return (
    <article className={`queue-ticket ${ticket.priority === "Emergency" ? "priority" : ""}`}>
      <div className="ticket-number">{ticket.number}</div>
      <div className="ticket-info">
        <strong>{ticket.name}</strong>
        <span><UserRound size={14} /> {ticket.matric}</span>
      </div>
      <div className="ticket-meta">
        <span><Clock3 size={14} /> {ticket.wait}</span>
        {ticket.priority === "Emergency" && <b>Emergency</b>}
      </div>
      {onCall && <button className="btn btn-small btn-primary" onClick={() => onCall(ticket)}>Call</button>}
    </article>
  );
}
