import { useState } from "react";
import { BUSINESS } from "../data.js";

const EMPTY = { name: "", phone: "", email: "", type: "Wedding", date: "", guests: "", message: "" };

// Validation rules – each returns an error string or ""
const RULES = {
  name: (v) => (v.trim().length < 2 ? "Please enter your full name." : ""),
  phone: (v) => (/^(\+?91)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, "")) ? "" : "Enter a valid 10-digit Indian mobile number."),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email address."),
};

export default function InquiryForm({ id = "inquiry" }) {
  const [data, setData] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => {
    setData({ ...data, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    Object.keys(RULES).forEach((k) => { const m = RULES[k](data[k]); if (m) errs[k] = m; });
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // mailto-based submission: opens the visitor's email app with the details filled in
    const body = [
      `Name: ${data.name}`, `Phone: ${data.phone}`, `Email: ${data.email}`,
      `Event type: ${data.type}`, `Event date: ${data.date || "Not decided"}`,
      `Guests: ${data.guests || "Not decided"}`, "", data.message,
    ].join("\n");
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Event inquiry: ${data.type} – ${data.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    setData(EMPTY);
  };

  const field = (k, label, props = {}) => (
    <div className={`field ${errors[k] ? "has-error" : ""}`}>
      <label htmlFor={`${id}-${k}`}>{label}</label>
      <input id={`${id}-${k}`} value={data[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${id}-${k}-e` : undefined} {...props} />
      {errors[k] && <span className="error" id={`${id}-${k}-e`} role="alert">{errors[k]}</span>}
    </div>
  );

  return (
    <form className="form" onSubmit={submit} noValidate>
      {sent && <p className="notice" role="status">Your email app should now be open with your inquiry. Press send there and we will reply within one working day. You can also WhatsApp us on {BUSINESS.phone}.</p>}
      <div className="form-grid">
        {field("name", "Full name", { autoComplete: "name" })}
        {field("phone", "Phone / WhatsApp", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        <div className="field">
          <label htmlFor={`${id}-type`}>Event type</label>
          <select id={`${id}-type`} value={data.type} onChange={set("type")}>
            {["Wedding", "Destination Wedding", "Corporate Event", "Birthday / Private Party", "Other"].map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        {field("date", "Preferred date", { type: "date" })}
        {field("guests", "Approx. guests", { type: "number", min: 1, inputMode: "numeric" })}
      </div>
      <div className="field">
        <label htmlFor={`${id}-message`}>Tell us about your event</label>
        <textarea id={`${id}-message`} rows="4" value={data.message} onChange={set("message")} />
      </div>
      <button className="btn btn-gold" type="submit">Send inquiry</button>
    </form>
  );
}
