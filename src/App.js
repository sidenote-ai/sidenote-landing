import { useState } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');`;

const CONTACT_ENDPOINT = "https://script.google.com/macros/s/AKfycbwA2Gm0LoJHfs9pBc8_7ZriEtEGLZlBu_lDQyPKjrcxPgXKc-Slep5OfpG62n6a5YlJtg/exec";

const CSS = `
*{box-sizing:border-box;margin:0;padding:0;}
html,body{font-family:'Manrope',sans-serif;overflow-x:hidden;background:#f2f2f0;}
::-webkit-scrollbar{width:3px;}::-webkit-scrollbar-thumb{background:rgba(0,0,0,.1);}
.mn{font-family:'Manrope',sans-serif;}
.mo{font-family:'DM Mono',monospace;}
.page{min-height:100vh;background:#f2f2f0;display:flex;flex-direction:column;position:relative;overflow:hidden;}
.page::before{content:'';position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(ellipse 65% 50% at 60% 0%,rgba(255,255,255,.8) 0%,transparent 60%),
             radial-gradient(ellipse 40% 40% at 0% 100%,rgba(184,250,78,.12) 0%,transparent 55%);}
.hdr{position:relative;z-index:10;display:flex;align-items:center;justify-content:space-between;padding:20px 48px;}
.logo{display:flex;align-items:center;gap:9px;font-family:'DM Mono',monospace;font-size:13px;letter-spacing:.06em;color:#1a1a1e;font-weight:500;}
.hero{position:relative;z-index:5;flex:1;display:flex;flex-direction:column;padding:80px 48px 80px;max-width:960px;}
.hero-ey{display:inline-flex;align-items:center;gap:7px;font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.12em;color:#305CFF;text-transform:uppercase;margin-bottom:22px;font-weight:500;}
.hero-dot{width:5px;height:5px;border-radius:50%;background:#305CFF;}
.hero-h{font-weight:800;font-size:clamp(38px,5vw,68px);line-height:1.08;letter-spacing:-.04em;color:#1a1a1e;margin-bottom:20px;}
.hero-h .accent{color:#305CFF;}
.hero-h .green{color:#B8FA4E;text-shadow:0 0 1px rgba(0,0,0,.15);}
.hero-sub{font-size:16px;color:#555;line-height:1.72;max-width:600px;margin-bottom:44px;font-weight:400;}
.hero-cta{display:inline-flex;align-items:center;gap:0;background:#1a1a1e;border:none;border-radius:100px;cursor:pointer;overflow:hidden;transition:all 190ms;box-shadow:0 4px 20px rgba(26,26,30,.25);text-decoration:none;}
.hero-cta:hover{background:#2d2d32;transform:translateY(-1px);box-shadow:0 8px 28px rgba(26,26,30,.3);}
.hero-cta-t{font-family:'Manrope',sans-serif;font-size:14px;font-weight:700;color:#fff;padding:13px 22px 13px 24px;letter-spacing:-.01em;}
.hero-cta-a{width:38px;height:38px;background:#305CFF;border-radius:50%;margin:3px 3px 3px 0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;transition:transform 190ms;}
.hero-cta:hover .hero-cta-a{transform:rotate(45deg);}
.green-bar{position:relative;z-index:5;height:3px;background:linear-gradient(90deg,#B8FA4E 0%,#305CFF 100%);width:100%;}
.uc-section{position:relative;z-index:5;padding:80px 48px;border-top:1px solid rgba(0,0,0,.07);}
.uc-tag{font-family:'DM Mono',monospace;font-size:10px;letter-spacing:.12em;color:#305CFF;text-transform:uppercase;margin-bottom:14px;font-weight:500;display:flex;align-items:center;gap:7px;}
.uc-tag-dot{width:5px;height:5px;border-radius:50%;background:#B8FA4E;}
.uc-title{font-size:32px;font-weight:800;color:#1a1a1e;letter-spacing:-.03em;line-height:1.15;margin-bottom:48px;max-width:600px;}
.uc-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:0;border-left:1px solid rgba(0,0,0,.08);}
.uc-card{padding:32px 28px;border-right:1px solid rgba(0,0,0,.08);position:relative;}
.uc-card::before{content:'';position:absolute;top:0;left:0;width:100%;height:2px;background:transparent;transition:background 300ms;}
.uc-card:hover::before{background:#B8FA4E;}
.uc-num{font-family:'DM Mono',monospace;font-size:11px;color:#1a1a1e;letter-spacing:.04em;margin-bottom:16px;font-weight:500;}
.uc-card-title{font-size:18px;font-weight:800;color:#1a1a1e;letter-spacing:-.02em;margin-bottom:8px;line-height:1.25;}
.uc-card-desc{font-family:'DM Mono',monospace;font-size:11px;color:#888;letter-spacing:.02em;line-height:1.6;}
.contact{position:relative;z-index:5;background:rgba(255,255,255,.55);border-top:1px solid rgba(0,0,0,.07);padding:48px 48px;}
.contact-inner{max-width:720px;}
.ct-tag{font-family:'DM Mono',monospace;font-size:9px;letter-spacing:.12em;color:#305CFF;text-transform:uppercase;margin-bottom:8px;display:flex;align-items:center;gap:7px;}
.ct-title{font-family:'Manrope',sans-serif;font-size:24px;font-weight:800;color:#305CFF;letter-spacing:-.03em;margin-bottom:6px;}
.ct-sub{font-family:'Manrope',sans-serif;font-size:14px;color:#666;line-height:1.6;margin-bottom:28px;}
.ct-row{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;}
.ct-row3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:8px;}
.ct-field{margin-bottom:8px;}
.ct-label{font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.1em;color:#888;text-transform:uppercase;margin-bottom:4px;display:block;}
.ct-input{width:100%;border:1.5px solid rgba(0,0,0,.1);padding:9px 12px;font-family:'Manrope',sans-serif;font-size:13px;color:#1a1a1e;outline:none;transition:border-color 150ms;background:rgba(255,255,255,.8);}
.ct-input::placeholder{color:#bbb;}
.ct-input:focus{border-color:#305CFF;}
.ct-select{width:100%;border:1.5px solid rgba(0,0,0,.1);padding:9px 12px;font-family:'Manrope',sans-serif;font-size:13px;color:#1a1a1e;outline:none;transition:border-color 150ms;background:rgba(255,255,255,.8);appearance:none;-webkit-appearance:none;background-image:url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%23999' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center;cursor:pointer;}
.ct-select:focus{border-color:#305CFF;}
.ct-date-input{width:100%;border:1.5px solid rgba(0,0,0,.1);padding:9px 12px;font-family:'Manrope',sans-serif;font-size:13px;color:#1a1a1e;outline:none;transition:border-color 150ms;background:rgba(255,255,255,.8);cursor:pointer;}
.ct-date-input:focus{border-color:#305CFF;}
.ct-date-input::-webkit-calendar-picker-indicator{cursor:pointer;opacity:0.5;}
.ct-submit{width:100%;background:#1a1a1e;color:#fff;border:none;padding:12px;font-family:'Manrope',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:all 150ms;letter-spacing:-.01em;margin-top:12px;}
.ct-submit:hover{background:#305CFF;}
.ct-submit:disabled{background:#ccc;cursor:default;}
.ct-sent{display:flex;align-items:center;gap:10px;padding:20px;background:rgba(184,250,78,.15);border:1.5px solid rgba(184,250,78,.4);margin-top:4px;}
.ct-sep{height:1px;background:rgba(0,0,0,.06);margin:16px 0;}
.ct-section-label{font-family:'DM Mono',monospace;font-size:8px;letter-spacing:.12em;color:#305CFF;text-transform:uppercase;margin-bottom:12px;margin-top:8px;}
.foot{position:relative;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:14px 48px;border-top:1px solid rgba(0,0,0,.07);font-family:'DM Mono',monospace;font-size:10px;color:#888;}
@media(max-width:768px){
  .hero{padding:40px 24px 40px;}.hero-h{font-size:32px;}
  .uc-grid{grid-template-columns:1fr 1fr;}.uc-card{border-bottom:1px solid rgba(0,0,0,.08);}
  .uc-section,.contact{padding:48px 24px;}.hdr,.foot{padding:16px 24px;}
  .ct-row,.ct-row3{grid-template-columns:1fr;}
}
@media(max-width:480px){.uc-grid{grid-template-columns:1fr;}}
`;

const TIMEZONES = [
  "UTC-12:00 Baker Island","UTC-11:00 Samoa","UTC-10:00 Hawaii","UTC-09:00 Alaska",
  "UTC-08:00 Pacific (Los Angeles)","UTC-07:00 Mountain (Denver)","UTC-06:00 Central (Chicago)",
  "UTC-05:00 Eastern (New York)","UTC-04:00 Atlantic (Halifax)","UTC-03:00 Buenos Aires, Sao Paulo",
  "UTC-02:00 Mid-Atlantic","UTC-01:00 Azores","UTC+00:00 London, Lisbon",
  "UTC+01:00 Paris, Berlin, Lagos","UTC+02:00 Cairo, Athens, Johannesburg",
  "UTC+03:00 Istanbul, Moscow, Nairobi","UTC+03:30 Tehran",
  "UTC+04:00 Dubai, Baku","UTC+04:30 Kabul","UTC+05:00 Karachi, Tashkent",
  "UTC+05:30 Mumbai, Colombo","UTC+05:45 Kathmandu","UTC+06:00 Dhaka, Almaty",
  "UTC+06:30 Yangon","UTC+07:00 Bangkok, Jakarta","UTC+08:00 Singapore, Hong Kong, Perth",
  "UTC+09:00 Tokyo, Seoul","UTC+09:30 Adelaide","UTC+10:00 Sydney, Melbourne",
  "UTC+11:00 Solomon Islands","UTC+12:00 Auckland, Fiji","UTC+13:00 Tonga",
];
const TIME_SLOTS = [
  "9:00 AM - 10:00 AM","10:00 AM - 11:00 AM","11:00 AM - 12:00 PM",
  "12:00 PM - 1:00 PM","1:00 PM - 2:00 PM","2:00 PM - 3:00 PM",
  "3:00 PM - 4:00 PM","4:00 PM - 5:00 PM","5:00 PM - 6:00 PM","6:00 PM - 7:00 PM",
];

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [msg, setMsg] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [tz, setTz] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const send = async () => {
    if (!name.trim() || !email.trim()) return;
    setSending(true);
    const payload = { timestamp: new Date().toISOString(), name: name.trim(), email: email.trim(), organisation: org.trim(), message: msg.trim(), preferred_date: date, preferred_time: time, timezone: tz };
    if (CONTACT_ENDPOINT) {
      try { await fetch(CONTACT_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(payload) }); } catch {}
    } else { console.log("Contact form:", payload); }
    setSending(false);
    setSent(true);
  };

  return (
    <div className="contact" id="contact">
      <div className="contact-inner">
        <div className="ct-tag mo"><span className="uc-tag-dot"/>Get in touch</div>
        <div className="ct-title mn">Book a walkthrough</div>
        <div className="ct-sub mn">We're onboarding early teams. Leave your details and preferred time, and we'll set up a session within the week.</div>
        {sent ? (
          <div className="ct-sent">
            <span style={{fontSize:22}}>✓</span>
            <div>
              <div style={{fontFamily:"'Manrope',sans-serif",fontSize:14,fontWeight:700,color:"#1a1a1e",marginBottom:2}}>Booked. We'll confirm shortly.</div>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:10,color:"#888"}}>Check your inbox for a confirmation.</div>
            </div>
          </div>
        ) : (
          <>
            <div className="ct-row">
              <div className="ct-field"><label className="ct-label">Your name *</label><input className="ct-input mn" placeholder="Name" value={name} onChange={e=>setName(e.target.value)}/></div>
              <div className="ct-field"><label className="ct-label">Work email *</label><input className="ct-input mn" placeholder="your@company.com" value={email} onChange={e=>setEmail(e.target.value)}/></div>
            </div>
            <div className="ct-field"><label className="ct-label">Company</label><input className="ct-input mn" style={{width:"100%"}} placeholder="Company name" value={org} onChange={e=>setOrg(e.target.value)}/></div>
            <div className="ct-field"><label className="ct-label">What are you looking to simulate?</label><textarea className="ct-input mn" style={{width:"100%",minHeight:64,resize:"vertical",lineHeight:1.55}} placeholder="A pricing change, a product launch, a policy decision..." value={msg} onChange={e=>setMsg(e.target.value)}/></div>
            <div className="ct-sep"/>
            <div className="ct-section-label">Preferred meeting time</div>
            <div className="ct-row3">
              <div className="ct-field"><label className="ct-label">Date</label><input type="date" className="ct-date-input mn" value={date} onChange={e=>setDate(e.target.value)} min={new Date().toISOString().split("T")[0]}/></div>
              <div className="ct-field"><label className="ct-label">Time</label><select className="ct-select mn" value={time} onChange={e=>setTime(e.target.value)}><option value="">Select a time</option>{TIME_SLOTS.map(t=><option key={t} value={t}>{t}</option>)}</select></div>
              <div className="ct-field"><label className="ct-label">Timezone</label><select className="ct-select mn" value={tz} onChange={e=>setTz(e.target.value)}><option value="">Select timezone</option>{TIMEZONES.map(t=><option key={t} value={t}>{t}</option>)}</select></div>
            </div>
            <button className="ct-submit mn" onClick={send} disabled={!name.trim()||!email.trim()||sending}>{sending ? "Sending..." : "Request a walkthrough"}</button>
          </>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const scrollToContact = () => { document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); };
  return (
    <>
      <style>{FONTS+CSS}</style>
      <div className="page">
        <div className="hdr">
          <div className="logo mo">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M2 9C2 5.5 5.2 2 9 2s7 3.5 7 7" stroke="#1a1a1e" strokeWidth="1.8" strokeLinecap="round"/><path d="M2 9C2 12.5 5.2 16 9 16s7-3.5 7-7" stroke="#1a1a1e" strokeWidth=".9" strokeLinecap="round" opacity=".3"/><circle cx="9" cy="9" r="2" fill="#1a1a1e"/></svg>
            /sidenote.ai
          </div>
          <button className="hero-cta" onClick={scrollToContact} style={{transform:"scale(0.85)",transformOrigin:"right center"}}>
            <span className="hero-cta-t">Request early access</span>
            <span className="hero-cta-a">↗</span>
          </button>
        </div>

        <div className="hero">
          <div className="hero-ey mo"><span className="hero-dot"/>Probabilistic Decision Simulation</div>
          <h1 className="hero-h">Visualizing the future<br/>so you can commit<br/>to <span className="accent">the present.</span></h1>
          <p className="hero-sub">Pressure-test your decision against synthetic personas modeled across varying biases to reveal who converts, who doesn't, and why.</p>
        </div>

        <div className="green-bar"/>

        <div className="uc-section">
          <div className="uc-tag mo"><span className="uc-tag-dot"/>What you can simulate</div>
          <div className="uc-title mn">Run your decisions, products, and policies through permutations of synthetic humans before they hit the real world.</div>
          <div className="uc-grid">
            <div className="uc-card"><div className="uc-num mo">01</div><div className="uc-card-title mn">Pricing Decisions</div><div className="uc-card-desc mo">Model how each segment responds to a price change. See who absorbs it, who churns, and where cascade risk lives.</div></div>
            <div className="uc-card"><div className="uc-num mo">02</div><div className="uc-card-title mn">Product Launches</div><div className="uc-card-desc mo">Simulate adoption curves, segment sequencing, and social proof dynamics before you commit resources.</div></div>
            <div className="uc-card"><div className="uc-num mo">03</div><div className="uc-card-title mn">Policy and Mandates</div><div className="uc-card-desc mo">Understand resistance patterns and compliance rates before rolling out an internal or external policy change.</div></div>
            <div className="uc-card"><div className="uc-num mo">04</div><div className="uc-card-title mn">Go-to-Market Strategy</div><div className="uc-card-desc mo">Test which segment to lead with, which channel to prioritise, and what message resonates with confidence intervals.</div></div>
          </div>
        </div>

        <ContactForm />

        <div className="foot">
          <span className="mo">© 2026 sidenote.ai</span>
        </div>
      </div>
    </>
  );
}
