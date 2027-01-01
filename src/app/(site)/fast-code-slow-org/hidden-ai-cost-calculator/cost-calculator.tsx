"use client";

import { useState } from "react";

const fields = [
  ["AI-assisted changes per month", "60"],
  ["Review minutes per AI-assisted change", "18"],
  ["Review minutes per comparable manual change", "10"],
  ["Extra hours maintaining AI checks per month", "4"],
  ["Loaded cost per engineering hour (USD)", "100"],
];

export default function CostCalculator() {
  const [values, setValues] = useState(() => fields.map(([, value]) => value));
  const [changes, assisted, manual, upkeep, rate] = values.map(Number);
  const hours = changes * (assisted - manual) / 60 + upkeep;
  const cost = hours * rate;
  const valid = values.every(value => value.trim() !== "" && Number(value) >= 0)
    && Number.isSafeInteger(changes) && Number.isFinite(cost);
  return (
    <section aria-label="Monthly AI review cost calculator" style={{ padding: 22, background: "#e9f2d7", font: "17px/1.5 Arial, sans-serif" }}>
      {fields.map(([label], i) => (
        <label key={label} style={{ display: "block", marginBottom: 14 }}>
          {label}
          <input type="number" min="0" step={i === 0 ? 1 : "any"} value={values[i]}
            style={{ display: "block", boxSizing: "border-box", width: "100%", padding: 9, background: "white", color: "#142e27", border: "1px solid #55776c", fontSize: 18 }}
            onChange={event => setValues(values.map((v, j) => i === j ? event.target.value : v))} />
        </label>
      ))}
      <output aria-live="polite" style={{ display: "block", fontWeight: 700, marginBottom: 14, overflowWrap: "anywhere" }}>
        {valid ? `Monthly difference: ${hours.toFixed(2)} hours · ${cost.toLocaleString("en-US", { style: "currency", currency: "USD" })}`
          : "Enter nonnegative numbers and a whole number of changes."}
      </output>
      <button type="button" style={{ background: "#153b32", color: "white", padding: "10px 16px", cursor: "pointer" }}
        onClick={() => setValues(fields.map(([, value]) => value))}>Reset example</button>
    </section>
  );
}
