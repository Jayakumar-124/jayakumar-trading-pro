
import React, { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "jayakumarTradingNotes";

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800;900&display=swap');

*{margin:0;padding:0;box-sizing:border-box}
body{background:#080d18;color:#e8eef9;font-family:Montserrat,Arial,sans-serif;font-size:15px}
button,input{font:inherit}
button{cursor:pointer}
.app{display:flex;min-height:100vh;background:#080d18}
.sidebar{width:250px;background:#0d1525;border-right:1px solid #1e2b40;padding:26px 18px;display:flex;flex-direction:column;flex-shrink:0}
.logo{display:flex;align-items:center;gap:12px;margin-bottom:45px;padding:0 8px}
.logo-icon{width:43px;height:43px;border-radius:13px;background:linear-gradient(135deg,#00e6a0,#00a879);display:grid;place-items:center;color:#04150f;font-size:25px;font-weight:900}
.logo h2{font-size:15px;font-weight:900;letter-spacing:.5px}
.logo small{display:block;color:#00d99a;font-size:10px;letter-spacing:2px;margin-top:4px}
.nav-title{font-size:10px;color:#63718a;font-weight:800;letter-spacing:2px;padding:0 12px;margin-bottom:12px}
.nav-btn{display:flex;align-items:center;gap:13px;width:100%;border:0;background:transparent;color:#8e9bb0;padding:14px 13px;border-radius:10px;text-align:left;margin-bottom:6px;font-size:13px;font-weight:600;transition:.2s}
.nav-btn:hover,.nav-btn.active{background:#142a30;color:#00e6a0}
.nav-btn span{font-size:18px;width:23px;text-align:center}
.sidebar-bottom{margin-top:auto;border-top:1px solid #1e2b40;padding:20px 8px 0;color:#718098;font-size:11px;line-height:1.8}
.sidebar-bottom strong{color:#00d99a}
.main{flex:1;min-width:0;padding:28px 35px;max-width:1600px;margin:auto;width:100%}
.topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:30px;gap:15px}
.welcome small{color:#00d99a;font-size:11px;font-weight:800;letter-spacing:2px}
.welcome h1{font-size:25px;margin-top:7px;font-weight:800}
.welcome p{color:#8290a8;font-size:12px;margin-top:7px}
.clock{background:#101b2c;border:1px solid #26364d;border-radius:12px;padding:12px 17px;text-align:right}
.clock strong{display:block;font-size:17px;color:#00e6a0}
.clock small{color:#8090a8;font-size:10px}
.section-title{font-size:19px;font-weight:800;margin-bottom:17px}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:27px}
.stat{background:#101a2a;border:1px solid #1e3047;border-radius:15px;padding:20px;position:relative;overflow:hidden}
.stat small{color:#8290a8;font-size:11px;font-weight:600}
.stat h2{font-size:27px;margin-top:12px;color:#f3f7ff}
.stat p{font-size:10px;color:#00d99a;margin-top:7px}
.stat-icon{position:absolute;right:17px;top:17px;font-size:23px}
.panel{background:#101a2a;border:1px solid #1e3047;border-radius:15px;padding:22px;margin-bottom:22px}
.panel-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:20px;flex-wrap:wrap}
.panel-head h2{font-size:16px}
.muted{color:#8290a8;font-size:12px}
.primary{border:0;border-radius:9px;background:#00d99a;color:#04150f;padding:11px 17px;font-size:12px;font-weight:800}
.primary:hover{background:#39ffc0}
.secondary{border:1px solid #30415a;background:#172438;color:#dce8f7;padding:10px 14px;border-radius:9px;font-size:12px;font-weight:700}
.secondary:hover{border-color:#00d99a;color:#00d99a}
.calendar-head{display:flex;align-items:center;gap:12px}
.month-label{font-size:16px;font-weight:800;min-width:155px;text-align:center}
.arrow{background:#172438;border:1px solid #30415a;color:#fff;width:34px;height:34px;border-radius:8px;font-size:18px}
.calendar{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:9px}
.weekday{text-align:center;color:#72829b;font-size:10px;font-weight:800;padding:10px 0}
.day{min-height:105px;border:1px solid #25354b;border-radius:10px;background:#0d1727;padding:11px;cursor:pointer;transition:.2s;position:relative}
.day:hover{border-color:#00d99a;transform:translateY(-2px)}
.day.empty{background:transparent;border:0;cursor:default}
.day.today{border-color:#00d99a;background:#102b2b}
.day.saved:after{content:'';width:7px;height:7px;border-radius:50%;background:#00e6a0;position:absolute;right:10px;top:12px}
.day-num{font-size:14px;font-weight:800}
.day-label{font-size:9px;color:#00d99a;margin-top:9px;font-weight:700}
.day-note{font-size:9px;color:#8e9bb0;margin-top:8px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.progress-track{height:9px;background:#26364c;border-radius:20px;overflow:hidden;margin-top:13px}
.progress-fill{height:100%;background:linear-gradient(90deg,#00a879,#00efac);border-radius:20px}
.journal-list{display:flex;flex-direction:column;gap:10px}
.journal-item{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px;background:#0c1727;border:1px solid #25354b;border-radius:10px;cursor:pointer}
.journal-item:hover{border-color:#00d99a}
.journal-date{color:#00d99a;font-size:12px;font-weight:800}
.journal-preview{font-size:11px;color:#8190a8;margin-top:5px;max-width:500px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.editor-overlay{position:fixed;inset:0;background:#080d18;z-index:20;display:flex;flex-direction:column;padding:25px 5%;overflow:auto}
.editor-top{display:flex;align-items:center;justify-content:space-between;gap:15px;flex-wrap:wrap;border-bottom:1px solid #26364c;padding-bottom:18px}
.editor-heading h2{font-size:21px}
.editor-heading p{font-size:12px;color:#8290a8;margin-top:7px}
.toolbar{display:flex;gap:7px;flex-wrap:wrap;margin:17px 0}
.toolbar button{background:#172438;border:1px solid #30415a;color:#eaf3ff;padding:9px 13px;border-radius:7px;font-size:12px}
.toolbar button:hover{border-color:#00d99a;color:#00d99a}
.note-area{background:#101a2a;border:1px solid #30415a;border-radius:12px;padding:25px;min-height:400px;flex:1;color:#eaf3ff;font-size:14px;line-height:1.8;outline:none;overflow:auto}
.note-area:empty:before{content:'Start writing your trading notes here... You can paste screenshots using Ctrl + V.';color:#66758e}
.note-area img{max-width:100%;height:auto;border-radius:10px;display:block;margin:15px 0}
.note-area h1,.note-area h2{color:#00e6a0;margin:15px 0}
.note-area ul,.note-area ol{padding-left:25px}
.editor-actions{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:17px}
.editor-actions small{color:#8290a8;font-size:11px}
.search{background:#0c1727;border:1px solid #30415a;border-radius:9px;color:white;padding:11px 14px;outline:none;width:250px;max-width:100%}
.search:focus{border-color:#00d99a}
.empty-message{text-align:center;padding:35px;color:#718098;font-size:13px}
.footer{text-align:center;color:#56657d;font-size:10px;padding:15px}
@media(max-width:900px){.sidebar{width:200px}.main{padding:22px}.stats{grid-template-columns:repeat(2,1fr)}}
@media(max-width:650px){.app{display:block}.sidebar{width:100%;padding:14px;display:block}.logo{margin-bottom:15px}.nav-title,.sidebar-bottom{display:none}.nav-btn{display:inline-flex;width:auto;padding:10px;margin:0 3px}.main{padding:17px}.topbar{align-items:flex-start}.welcome h1{font-size:20px}.clock{padding:9px}.stats{gap:9px}.stat{padding:14px}.stat h2{font-size:22px}.panel{padding:14px}.calendar{gap:4px}.day{min-height:75px;padding:7px 5px}.day-label{font-size:8px}.day-note{display:none}.weekday{font-size:9px}.editor-overlay{padding:16px}.note-area{padding:15px;min-height:350px}}
@media print{.sidebar,.topbar,.toolbar,.editor-actions{display:none!important}.editor-overlay{position:static;background:white;color:black;padding:0}.note-area{background:white;color:black;border:0;overflow:visible}.editor-heading{color:black}}
`;

function getSavedNotes() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

function App() {
  const [notes, setNotes] = useState(getSavedNotes);
  const [month, setMonth] = useState(new Date().getMonth());
  const [year, setYear] = useState(new Date().getFullYear());
  const [selected, setSelected] = useState(null);
  const [page, setPage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [time, setTime] = useState(new Date());
  const editorRef = useRef(null);
  const uploadRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const monthName = new Date(year, month).toLocaleString("en-US", {
    month: "long",
  });

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const today = new Date();

  const monthKeys = Object.keys(notes).filter((key) => {
    const [y, m] = key.split("-").map(Number);
    return y === year && m === month + 1;
  });

  const totalNotes = Object.keys(notes).filter(
    (key) => notes[key] && notes[key].trim() !== ""
  ).length;

  const currentMonthNotes = monthKeys.filter(
    (key) => notes[key] && notes[key].trim() !== ""
  ).length;

  const saveEditor = () => {
    if (!selected || !editorRef.current) return;
    const html = editorRef.current.innerHTML;
    setNotes((old) => ({ ...old, [selected.key]: html }));
  };

  const openDay = (day) => {
    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelected({ key, day, month, year });
  };

  useEffect(() => {
    if (selected && editorRef.current) {
      editorRef.current.innerHTML = notes[selected.key] || "";
    }
  }, [selected?.key]);

  const closeEditor = () => {
    saveEditor();
    setSelected(null);
  };

  const changeMonth = (direction) => {
    const date = new Date(year, month + direction, 1);
    setMonth(date.getMonth());
    setYear(date.getFullYear());
  };

  const insertFormat = (command) => {
    editorRef.current?.focus();
    document.execCommand(command, false, null);
  };

  const insertHeading = (tag) => {
    editorRef.current?.focus();
    document.execCommand("formatBlock", false, tag);
  };

  const addImage = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (!editorRef.current) return;
      editorRef.current.focus();
      document.execCommand(
        "insertHTML",
        false,
        `<img src="${reader.result}" alt="Trading screenshot" />`
      );
      saveEditor();
    };
    reader.readAsDataURL(file);
  };

  const handlePaste = (event) => {
    const items = Array.from(event.clipboardData?.items || []);
    const imageItem = items.find((item) => item.type.startsWith("image/"));
    if (imageItem) {
      event.preventDefault();
      addImage(imageItem.getAsFile());
    }
  };

  const downloadPDF = () => {
    saveEditor();
    window.print();
  };

  const journalEntries = Object.entries(notes)
    .filter(([key, value]) => value && value.trim() !== "")
    .filter(([key, value]) =>
      (key + " " + value.replace(/<[^>]*>/g, " "))
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => b[0].localeCompare(a[0]));

  const completed = Object.keys(notes).filter(
    (key) => notes[key] && notes[key].trim() !== ""
  ).length;

  const progress = Math.min(100, Math.round((completed / 30) * 100));

  return (
    <>
      <style>{styles}</style>

      <div className="app">
        <aside className="sidebar">
          <div className="logo">
            <div className="logo-icon">J</div>
            <div>
              <h2>JAYAKUMAR</h2>
              <small>TRADING PRO</small>
            </div>
          </div>

          <div className="nav-title">WORKSPACE</div>

          {[
            ["Dashboard", "⌂"],
            ["Calendar", "▦"],
            ["My Journal", "▤"],
            ["Progress", "↗"],
          ].map(([name, icon]) => (
            <button
              key={name}
              className={`nav-btn ${page === name ? "active" : ""}`}
              onClick={() => setPage(name)}
            >
              <span>{icon}</span>
              {name}
            </button>
          ))}

          <div className="sidebar-bottom">
            <strong>JAYAKUMAR TRADING PRO</strong>
            <br />
            Learn • Practice • Improve
            <br />
            Your personal trading journal.
          </div>
        </aside>

        <main className="main">
          <header className="topbar">
            <div className="welcome">
              <small>WELCOME TO YOUR TRADING SPACE</small>
              <h1>Hello, Jayakumar! 👋</h1>
              <p>Plan your trading journey. Track every learning day.</p>
            </div>
            <div className="clock">
              <strong>
                {time.toLocaleTimeString("en-IN", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                })}
              </strong>
              <small>
                {time.toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </small>
            </div>
          </header>

          {page === "Dashboard" && (
            <>
              <div className="stats">
                <div className="stat">
                  <span className="stat-icon">📅</span>
                  <small>Current Month</small>
                  <h2>{monthName}</h2>
                  <p>{year}</p>
                </div>
                <div className="stat">
                  <span className="stat-icon">📝</span>
                  <small>Total Journal Entries</small>
                  <h2>{totalNotes}</h2>
                  <p>Saved learning notes</p>
                </div>
                <div className="stat">
                  <span className="stat-icon">🎯</span>
                  <small>This Month</small>
                  <h2>{currentMonthNotes}</h2>
                  <p>Days with notes</p>
                </div>
                <div className="stat">
                  <span className="stat-icon">📈</span>
                  <small>Learning Progress</small>
                  <h2>{progress}%</h2>
                  <p>Based on 30-day target</p>
                </div>
              </div>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>📊 Monthly Trading Calendar</h2>
                    <p className="muted">Select any date to write your notes</p>
                  </div>
                  <div className="calendar-head">
                    <button className="arrow" onClick={() => changeMonth(-1)}>‹</button>
                    <div className="month-label">{monthName} {year}</div>
                    <button className="arrow" onClick={() => changeMonth(1)}>›</button>
                  </div>
                </div>

                <div className="calendar">
                  {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
                    <div className="weekday" key={d}>{d}</div>
                  ))}

                  {Array.from({ length: firstDay }, (_, i) => (
                    <div className="day empty" key={`empty-${i}`} />
                  ))}

                  {Array.from({ length: daysInMonth }, (_, i) => {
                    const day = i + 1;
                    const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                    const isToday =
                      today.getDate() === day &&
                      today.getMonth() === month &&
                      today.getFullYear() === year;
                    const saved = Boolean(notes[key] && notes[key].trim());

                    return (
                      <div
                        key={key}
                        className={`day ${isToday ? "today" : ""} ${saved ? "saved" : ""}`}
                        onClick={() => openDay(day)}
                      >
                        <div className="day-num">{day}</div>
                        <div className="day-label">DAY {day}</div>
                        <div className="day-note">
                          {saved ? "✓ Note saved" : " + Add note"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="panel">
                <div className="panel-head">
                  <div>
                    <h2>🚀 Learning Progress</h2>
                    <p className="muted">Keep building your trading knowledge</p>
                  </div>
                  <strong style={{ color: "#00d99a" }}>{progress}%</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </section>
            </>
          )}

          {page === "Calendar" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>📅 Trading Calendar</h2>
                  <p className="muted">Click a date to open your personal notes</p>
                </div>
                <div className="calendar-head">
                  <button className="arrow" onClick={() => changeMonth(-1)}>‹</button>
                  <div className="month-label">{monthName} {year}</div>
                  <button className="arrow" onClick={() => changeMonth(1)}>›</button>
                </div>
              </div>
              <div className="calendar">
                {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((d) => (
                  <div className="weekday" key={d}>{d}</div>
                ))}
                {Array.from({ length: firstDay }, (_, i) => (
                  <div className="day empty" key={i} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const day = i + 1;
                  const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                  const saved = Boolean(notes[key] && notes[key].trim());
                  return (
                    <div
                      key={key}
                      className={`day ${saved ? "saved" : ""}`}
                      onClick={() => openDay(day)}
                    >
                      <div className="day-num">{day}</div>
                      <div className="day-label">DAY {day}</div>
                      <div className="day-note">{saved ? "✓ Note saved" : "+ Add note"}</div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {page === "My Journal" && (
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2>📓 My Trading Journal</h2>
                  <p className="muted">All your saved trading notes in one place</p>
                </div>
                <input
                  className="search"
                  placeholder="Search notes..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="journal-list">
                {journalEntries.length === 0 ? (
                  <div className="empty-message">No journal entries found. Open Calendar and add your first note!</div>
                ) : (
                  journalEntries.map(([key, value]) => (
                    <div
                      className="journal-item"
                      key={key}
                      onClick={() => {
                        const [y, m, d] = key.split("-").map(Number);
                        setYear(y);
                        setMonth(m - 1);
                        setSelected({ key, day: d, year: y, month: m - 1 });
                      }}
                    >
                      <div>
                        <div className="journal-date">📅 {key}</div>
                        <div className="journal-preview">
                          {value.replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").slice(0, 150)}
                        </div>
                      </div>
                      <span>→</span>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}

          {page === "Progress" && (
            <section className="panel">
              <h2 className="section-title">🏆 Your Trading Learning Progress</h2>
              <p className="muted">Every note is one step forward in your journey.</p>
              <div style={{ marginTop: 30 }}>
                <div className="panel-head">
                  <strong>Total saved journal entries</strong>
                  <strong style={{ color: "#00d99a" }}>{totalNotes}</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
                <p className="muted" style={{ marginTop: 12 }}>{progress}% of your 30-day learning target</p>
              </div>
              <div style={{ marginTop: 35 }}>
                <h3 style={{ marginBottom: 12 }}>Your Trading Goals</h3>
                {[
                  "Learn market basics",
                  "Understand candlestick patterns",
                  "Practice technical analysis",
                  "Study risk management",
                  "Build a trading strategy",
                  "Review and improve every day",
                ].map((goal, index) => (
                  <div key={goal} className="journal-item" style={{ marginBottom: 9 }}>
                    <span>{index + 1}. {goal}</span>
                    <span style={{ color: "#00d99a" }}>Keep Learning</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="footer">
            JAYAKUMAR TRADING PRO • LEARN • PRACTICE • IMPROVE
          </div>
        </main>
      </div>

      {selected && (
        <div className="editor-overlay">
          <div className="editor-top">
            <div className="editor-heading">
              <h2>📝 Trading Journal – Day {selected.day}</h2>
              <p>{selected.key} • JAYAKUMAR TRADING PRO</p>
            </div>
            <div style={{ display: "flex", gap: 9 }}>
              <button className="secondary" onClick={downloadPDF}>⬇ Download PDF</button>
              <button className="secondary" onClick={closeEditor}>✕ Close</button>
            </div>
          </div>

          <div className="toolbar">
            <button onClick={() => insertHeading("H1")}>Heading 1</button>
            <button onClick={() => insertHeading("H2")}>Heading 2</button>
            <button onClick={() => insertFormat("bold")}><b>B</b></button>
            <button onClick={() => insertFormat("italic")}><i>I</i></button>
            <button onClick={() => insertFormat("underline")}><u>U</u></button>
            <button onClick={() => insertFormat("insertUnorderedList")}>• Bullet List</button>
            <button onClick={() => insertFormat("insertOrderedList")}>1. Number List</button>
            <button onClick={() => uploadRef.current?.click()}>📷 Add Photo</button>
            <input
              ref={uploadRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={(e) => {
                Array.from(e.target.files || []).forEach(addImage);
                e.target.value = "";
              }}
            />
          </div>

          <div
            ref={editorRef}
            className="note-area"
            contentEditable
            suppressContentEditableWarning
            onInput={saveEditor}
            onPaste={handlePaste}
          />

          <div className="editor-actions">
            <small>💡 Tip: Paste screenshots directly using Ctrl + V or use Add Photo.</small>
            <button className="primary" onClick={closeEditor}>✓ Save Notes</button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
