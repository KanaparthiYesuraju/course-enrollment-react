import { useEffect, useState, useCallback } from "react";
import { api } from "../api.js";
import Masthead from "../components/Masthead.jsx";

function initials(name) {
  return name.split(" ").filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join("");
}

export default function Dashboard({ student, onLogout }) {
  const [semester, setSemester] = useState(student.currentSemester);
  const [subjects, setSubjects] = useState([]);
  const [enrolled, setEnrolled] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [loadError, setLoadError] = useState("");
  const [enrolling, setEnrolling] = useState(false);

  const enrolledIds = new Set(enrolled.map(e => e.subjectId));
  const totalCredits = enrolled.reduce((sum, e) => sum + e.credits, 0);

  const loadEnrolled = useCallback(async () => {
    const data = await api.getEnrolled(student.id);
    setEnrolled(data);
  }, [student.id]);

  const loadSubjects = useCallback(async () => {
    setLoadError("");
    try {
      const data = await api.getSubjects(semester, student.branch);
      setSubjects(data);
    } catch (err) {
      setLoadError(err.message);
    }
  }, [semester, student.branch]);

  useEffect(() => { loadEnrolled(); }, [loadEnrolled]);
  useEffect(() => { loadSubjects(); setSelected(new Set()); }, [loadSubjects]);

  function toggleSelect(id) {
    const next = new Set(selected);
    next.has(id) ? next.delete(id) : next.add(id);
    setSelected(next);
  }

  async function handleEnroll() {
    if (!selected.size) return;
    setEnrolling(true);
    try {
      await api.enroll(student.id, Array.from(selected));
      await loadEnrolled();
      setSelected(new Set());
    } catch (err) {
      alert(err.message);
    } finally {
      setEnrolling(false);
    }
  }

  const sortedEnrolled = [...enrolled].sort(
    (a, b) => a.semester - b.semester || a.subjectCode.localeCompare(b.subjectCode)
  );

  return (
    <>
      <Masthead student={student} onLogout={onLogout} />
      <main className="dashboard-wrap">

        <div className="id-card">
          <div className="initials">{initials(student.fullName)}</div>
          <div className="id-card-info">
            <div className="name">{student.fullName}</div>
            <div><div className="label">Roll Number</div><div className="value">{student.rollNumber}</div></div>
            <div><div className="label">Branch</div><div className="value">{student.branch}</div></div>
            <div><div className="label">Semester</div><div className="value">Semester {student.currentSemester}</div></div>
            <div><div className="label">Total Credits Enrolled</div><div className="value">{totalCredits}</div></div>
          </div>
        </div>

        <section className="panel">
          <div className="panel-head">
            <h3>Available Subjects</h3>
            <span className="hint">Select subjects to enroll for the semester</span>
          </div>
          <div className="panel-body">
            <div className="semester-select-row">
              <div className="field">
                <label>Viewing Semester</label>
                <select value={semester} onChange={e => setSemester(parseInt(e.target.value, 10))}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>Semester {n}</option>)}
                </select>
              </div>
            </div>

            {loadError && <div className="alert alert-error show">{loadError}</div>}

            <table className="ledger">
              <thead>
                <tr><th></th><th>Code</th><th>Subject</th><th className="credits">Credits</th><th></th></tr>
              </thead>
              <tbody>
                {subjects.map(s => {
                  const already = enrolledIds.has(s.id);
                  return (
                    <tr key={s.id}>
                      <td>
                        <input type="checkbox" disabled={already}
                          checked={already || selected.has(s.id)}
                          onChange={() => toggleSelect(s.id)} />
                      </td>
                      <td className="code">{s.subjectCode}</td>
                      <td>{s.subjectName}</td>
                      <td className="credits">{s.credits}</td>
                      <td>{already && <span className="badge-enrolled">Enrolled</span>}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {subjects.length === 0 && !loadError && (
              <div className="empty-state">No subjects found for this semester yet.</div>
            )}

            <button className="btn-enroll" disabled={!selected.size || enrolling} onClick={handleEnroll}>
              {enrolling ? "Enrolling…" : "Enroll in Selected Subjects"}
            </button>
          </div>
        </section>

        <section className="panel">
          <div className="panel-head">
            <h3>Academic Ledger — Enrolled Subjects</h3>
            <span className="hint">Credits on record</span>
          </div>
          <div className="panel-body">
            <table className="ledger">
              <thead>
                <tr><th>Code</th><th>Subject</th><th style={{ textAlign: "center" }}>Semester</th><th style={{ textAlign: "center" }}>Credits</th><th>Status</th></tr>
              </thead>
              <tbody>
                {sortedEnrolled.map(e => (
                  <tr key={e.enrollmentId}>
                    <td className="code">{e.subjectCode}</td>
                    <td>{e.subjectName}</td>
                    <td style={{ textAlign: "center" }}>{e.semester}</td>
                    <td className="credits">{e.credits}</td>
                    <td><span className="badge-enrolled">Enrolled</span></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><td colSpan={3}>Total Credits</td><td className="credits">{totalCredits}</td><td></td></tr>
              </tfoot>
            </table>
            {enrolled.length === 0 && (
              <div className="empty-state">You have not enrolled in any subjects yet.</div>
            )}
          </div>
        </section>

      </main>
      <footer className="site-footer">MALLA REDDY UNIVERSITY · ACADEMIC YEAR 2026–27</footer>
    </>
  );
}
