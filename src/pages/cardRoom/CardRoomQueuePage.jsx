import QueueBoard from "../../components/queue/QueueBoard";

export default function CardRoomQueuePage() {
  const tickets = [
    { id: 1, number: "A-042", name: "Maryam Ibrahim", matric: "CSC/21/1045", wait: "8 min", priority: "Normal" },
    { id: 2, number: "A-043", name: "John Samuel", matric: "MTH/22/0381", wait: "12 min", priority: "Normal" },
  ];
  return (
    <>
      <div className="page-heading"><div><span className="eyebrow">Card room</span><h1>Patient queue</h1></div></div>
      <QueueBoard title="Waiting patients" tickets={tickets} onCall={(ticket) => alert(`Calling ${ticket.name}`)} />
    </>
  );
}
