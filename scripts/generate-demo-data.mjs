import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const outputDirectory = resolve(process.argv[2] || "data");
mkdirSync(outputDirectory, { recursive: true });

const rowsToCsv = (rows) => {
  const headers = Object.keys(rows[0]);
  const escape = (value) => `"${String(value).replaceAll('"', '""')}"`;
  return [headers.join(","), ...rows.map((row) => headers.map((key) => escape(row[key])).join(","))].join("\n");
};
const save = (name, rows) => writeFileSync(resolve(outputDirectory, name), rowsToCsv(rows));
const pad = (value) => String(value).padStart(2, "0");
const date = (day) => `2026-10-${pad(day)}`;
const inPatternWindow = (day) => day >= 15 && day <= 25;

const operational = [];
const workforce = [];
for (let day = 1; day <= 31; day += 1) {
  for (const [index, shift] of ["day", "evening", "night"].entries()) {
    const pattern = shift === "evening" && inPatternWindow(day);
    operational.push({
      date: date(day), shift, area: "ED", arrivals: 34 + ((day * 7 + index * 5) % 21),
      occupancy_pct: pattern ? 92 + (day % 6) : 68 + ((day * 3 + index * 4) % 19),
      median_wait_minutes: pattern ? 132 + ((day * 11) % 35) : 61 + ((day * 5 + index * 7) % 39),
      boarding_hours: pattern ? (4.6 + (day % 8) / 10).toFixed(1) : (1.8 + ((day + index) % 13) / 10).toFixed(1)
    });
    workforce.push({
      date: date(day), shift, area: "ED", planned_staff: shift === "night" ? 9 : 12,
      actual_staff: pattern ? 9 + (day % 2) : 11 + ((day + index) % 2),
      workload_score: pattern ? 8 + (day % 3) : 4 + ((day + index) % 3),
      safety_concerns: pattern ? 2 + (day % 3) : day % 9 === 0 ? 1 : 0
    });
  }
}

const incidents = [];
for (let record = 1; record <= 32; record += 1) {
  const day = record <= 6 ? record * 2 : 15 + ((record * 3) % 11);
  const evening = record > 6;
  incidents.push({
    incident_id: `SYN-${pad(record)}`, timestamp: `${date(day)}T${pad(evening ? 16 + (record % 6) : 9 + (record % 4))}:20:00`,
    area: "ED", shift: evening ? "evening" : "day", category: record % 3 === 0 ? "communication" : "waiting-area distress",
    harm_level: record % 8 === 0 ? "moderate" : "no harm", summary: evening ? "Synthetic report: prolonged wait and no clear patient update." : "Synthetic report: routine safety observation."
  });
}

const feedback = [];
for (let record = 1; record <= 126; record += 1) {
  const day = 1 + ((record * 7) % 31);
  const pattern = inPatternWindow(day) && record % 2 === 0;
  feedback.push({
    feedback_id: `SYN-F-${pad(record)}`, received_date: date(day), area: "ED", channel: record % 3 === 0 ? "survey" : "comment",
    rating_1_to_5: pattern ? 1 + (record % 2) : 3 + (record % 3),
    theme: pattern ? "communication" : record % 4 === 0 ? "waiting time" : "care experience",
    comment: pattern ? "Synthetic feedback: I did not know why the wait was taking so long." : "Synthetic feedback: staff were helpful and clear."
  });
}

const appointments = [];
for (let record = 1; record <= 218; record += 1) {
  const day = 1 + ((record * 11) % 31);
  const lateMonth = day >= 22 && record % 3 === 0;
  appointments.push({
    event_id: `SYN-A-${pad(record)}`, event_date: date(day), clinic: ["Cardiology", "MRI", "Respiratory", "Orthopaedics"][record % 4],
    change_type: lateMonth ? "rescheduled" : record % 5 === 0 ? "cancelled" : "confirmed",
    notice_hours: lateMonth ? 12 + (record % 28) : 72 + ((record * 9) % 168),
    patient_contacted: lateMonth && record % 4 === 0 ? "no" : "yes"
  });
}

save("operational_shift_metrics.csv", operational);
save("workforce_observations.csv", workforce);
save("safety_incidents.csv", incidents);
save("patient_feedback.csv", feedback);
save("appointment_operations.csv", appointments);
console.log(`Created synthetic October 2026 data in ${outputDirectory}`);
