export function resolvePriority(value) {
  if (value === "Emergency" || value === "Urgent") return value;
  return "Routine";
}

export function buildTicketNumber(department) {
  const prefixes = {
    "Card Room": "A",
    Emergency: "E",
    Laboratory: "L",
    "Injection & Dressing": "C",
    Dispensary: "P",
    "Drug Store": "D",
    Records: "R",
  };
  const suffix = `${Date.now()}${Math.floor(Math.random() * 10)}`.slice(-6);
  return `${prefixes[department] || "Q"}-${suffix}`;
}
