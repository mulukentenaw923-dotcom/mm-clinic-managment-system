import { buildReports } from "../services/reportService.js";

export async function getReports(req, res) {
  const report = await buildReports({
    from: req.query.from,
    to: req.query.to,
  });
  return res.json({ report });
}
