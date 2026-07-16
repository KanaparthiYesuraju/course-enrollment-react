export default function Masthead({ student, onLogout }) {
  return (
    <header className="masthead">
      <div className="masthead-inner">
        <svg className="crest" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 4 L56 14 V30 C56 45 46 55 32 60 C18 55 8 45 8 30 V14 Z" fill="#132743" stroke="#b3872f" strokeWidth="2"/>
          <path d="M32 14 V46 M22 22 H42 M20 32 H44" stroke="#f2ede1" strokeWidth="2" fill="none"/>
          <circle cx="32" cy="14" r="3" fill="#b3872f"/>
        </svg>
        <div className="masthead-titles">
          <span className="eyebrow">Malla Reddy University</span>
          <h1>Course Enrollment System</h1>
          <span className="sub">Office of Academic Affairs · B.Tech Engineering</span>
        </div>
        {student && (
          <div className="masthead-right">
            <div className="student-chip">
              <strong>{student.fullName}</strong>
              <span>{student.rollNumber}</span>
            </div>
            <button className="btn-logout" onClick={onLogout}>Sign Out</button>
          </div>
        )}
      </div>
    </header>
  );
}
