// RSVP modal for Haveli Dusk — lazy-loaded (code-split) so it never
// blocks the envelope gate. Same markup/text as the final preview.
import { useState } from "react";

export default function HaveliRsvpModal({ onClose, onRsvp }) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState("yes");
  const [guests, setGuests] = useState("1");
  const [note, setNote] = useState("");
  const [thanksMsg, setThanksMsg] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const data = { name: name.trim(), attending, guests, note };
    if (onRsvp) onRsvp(data);
    setThanksMsg(attending === "yes"
      ? data.name + ", aap ka RSVP mil gaya — " + guests + " guest(s) ke sath intezaar rahega. April mein milte hain!"
      : data.name + ", jawab ke liye shukriya. Aap ki duayein hamare sath hain.");
  };
  return (
    <div className="modal open" role="dialog" aria-modal="true" aria-label="RSVP form"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet">
        <button className="close" aria-label="Close RSVP" onClick={onClose}>×</button>
        {!thanksMsg ? (
          <form onSubmit={submit}>
            <h3 className="script">RSVP</h3>
            <p className="serif" style={{ textAlign: "center", color: "#7A5A44", fontSize: 18, margin: "2px 0 0" }}>Aa rahe hain? Humein bata dein.</p>
            <label htmlFor="hd-gname">Your name</label>
            <input id="hd-gname" required placeholder="e.g. Ahmed Raza" autoComplete="name"
              value={name} onChange={(e) => setName(e.target.value)} />
            <label>Will you attend?</label>
            <div className="seg">
              <button type="button" className={attending === "yes" ? "on" : ""} onClick={() => setAttending("yes")}>Ji haan, InshaAllah</button>
              <button type="button" className={attending === "no" ? "on" : ""} onClick={() => setAttending("no")}>Afsos, nahi aa sakta</button>
            </div>
            <label htmlFor="hd-guests">Guests (including you)</label>
            <select id="hd-guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
              <option>1</option><option>2</option><option>3</option><option>4</option><option>5+</option>
            </select>
            <label htmlFor="hd-note">Message for the couple (optional)</label>
            <textarea id="hd-note" rows={2} placeholder="Mubarak ho!"
              value={note} onChange={(e) => setNote(e.target.value)} />
            <button className="btn" style={{ width: "100%", marginTop: 20 }} type="submit">Send RSVP</button>
          </form>
        ) : (
          <div className="thanks" style={{ display: "block" }}>
            <h3 className="script">Shukriya!</h3>
            <p className="serif" style={{ fontSize: 20 }}>{thanksMsg}</p>
            <button className="btn" onClick={onClose}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
