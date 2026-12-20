import { randomUUID } from "node:crypto";
import { OpdRegisterEntry } from "../models/index.js";

export async function createOpdEntry(visit, transaction) {
  return OpdRegisterEntry.create(
    {
      visitId: visit.id,
      opdNumber: `OPD-${randomUUID().slice(0, 8).toUpperCase()}`,
      diagnosis: visit.diagnosis,
    },
    { transaction },
  );
}
