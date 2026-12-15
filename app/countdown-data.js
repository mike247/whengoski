export function getCountdown(params = {}) {
  const rawName = typeof params.name === "string" ? params.name.trim() : "";
  const name = rawName.slice(0, 80) || "Ski trip";
  const rawDate = typeof params.date === "string" ? params.date : "";
  const parsed = new Date(`${rawDate}T00:00:00Z`);
  const date = /^[1-9]\d{3}-\d{2}-\d{2}$/.test(rawDate) &&
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === rawDate ? rawDate : null;

  return { name, date };
}
