import { useEffect } from "react";
import { Close } from "./icons.jsx";

export default function ResumeSheet({ onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="resume-page" role="region" aria-label="Ritesh Kumar Resume">
      <header className="cs-nav resume-page__nav">
        <button type="button" className="text-link cs-nav__back" onClick={onClose} data-cursor="open">
          <Close size={15} />
          BACK TO PORTFOLIO
        </button>
        <div className="cs-nav__actions">
          <a
            href="/Ritesh_Kumar_Resume.pdf"
            download="Ritesh_Kumar_Resume.pdf"
            className="cs-pill"
          >
            DOWNLOAD PDF ↓
          </a>
          <button
            type="button"
            className="cs-nav__share"
            onClick={() => window.print()}
          >
            PRINT / SAVE PDF
          </button>
        </div>
      </header>

      <article className="resume-sheet">
        <header className="resume-sheet__head">
          <div>
            <h1>RITESH KUMAR</h1>
            <p className="resume-sheet__role">Software Development Engineer</p>
          </div>
          <div className="resume-sheet__contacts">
            <a href="tel:+918946887702">+91 89468 87702</a>
            <a href="mailto:riteshkumar.nitk21@gmail.com">riteshkumar.nitk21@gmail.com</a>
            <a href="https://www.linkedin.com/in/ritesh-kumar-nitk" target="_blank" rel="noreferrer">
              linkedin.com/in/ritesh-kumar-nitk
            </a>
            <a href="https://github.com/RiteshKumarNitk" target="_blank" rel="noreferrer">
              github.com/RiteshKumarNitk
            </a>
          </div>
        </header>

        <section className="resume-sheet__sec">
          <h2>PROFESSIONAL SUMMARY</h2>
          <p>
            Full Stack Software Engineer with 4.5+ years of experience building enterprise web and
            mobile applications using C#, ASP.NET Core, ASP.NET MVC, React.js, Angular, and SQL
            Server. Skilled in REST APIs, database optimization, RBAC, and GIS integration.
          </p>
        </section>

        <section className="resume-sheet__sec">
          <h2>TECHNICAL SKILLS</h2>
          <div className="resume-sheet__skills">
            <p><strong>Languages:</strong> C#, JavaScript, TypeScript, SQL</p>
            <p><strong>Backend:</strong> ASP.NET Core, ASP.NET MVC 5, Web API, REST APIs, Entity Framework</p>
            <p><strong>Frontend:</strong> React.js, Angular, Next.js, HTML5, CSS3, Bootstrap, Tailwind</p>
            <p><strong>Mobile:</strong> Ionic, Capacitor, Flutter</p>
            <p><strong>Databases:</strong> SQL Server, PostgreSQL, Stored Procedures, Query Optimization</p>
            <p><strong>Tools:</strong> Git, GitHub, Docker, CI/CD</p>
          </div>
        </section>

        <section className="resume-sheet__sec">
          <h2>WORK EXPERIENCE</h2>
          <div className="resume-sheet__exp-head">
            <strong>Software Development Engineer | E Connect Pvt. Ltd. Solution</strong>
            <span>Apr 2022 – Present</span>
          </div>
          <p className="resume-sheet__sub">Projects for Jaipur Development Authority (JDA)</p>
          <ul className="resume-sheet__list">
            <li>
              Implemented eKYC verification workflows for JDA officials across web portals and
              mobile applications, streamlining digital verification and approval processes.
            </li>
            <li>
              Developed GIS-based infrastructure management solutions, including road information
              management systems and interactive mapping integrations.
            </li>
            <li>
              Developed RESTful APIs, optimized SQL queries and stored procedures, and implemented
              role-based access control to improve application performance, security, and data
              management.
            </li>
          </ul>
          <p className="resume-sheet__key">
            <strong>Key Projects:</strong> Samadhan Portal (App &amp; Admin Panel) · Scheme
            Transfer System · Financial Institution Management System (Property Mortgage) · JDA
            Mobile App · RIMS · Tree Guard Service · JDA Website Maintenance &amp; Showcase Pages ·
            Officers Dashboard (Task Manager, Meeting Calendar, Meeting Cum VC Booking, Room
            Management, Requisition, Allotment &amp; Life Certificate) · GIS-Based Rajasthan
            Government Mapping System · TreeGo · Guard Attendance System · eKYC
          </p>
        </section>

        <section className="resume-sheet__sec">
          <h2>EDUCATION &amp; ACHIEVEMENTS</h2>
          <div className="resume-sheet__edu">
            <div>
              <strong>Master of Computer Applications (MCA)</strong> — NIT Karnataka (NITK), Surathkal
            </div>
            <span>2021</span>
          </div>
          <div className="resume-sheet__edu">
            <div>
              <strong>Bachelor of Computer Applications (BCA)</strong> — University Maharaja College, Jaipur
            </div>
            <span>2018</span>
          </div>
          <p className="resume-sheet__key">
            <strong>Achievements:</strong> 1st Place, Coding Challenge – Udgam Tech Fest (2019) ·
            Team Leader, Media &amp; Coverage – IGNITE&apos;19 (All India MCA Meet) · Participant,
            Techno Milenge – Manipal Institute of Technology.
          </p>
        </section>
      </article>
    </div>
  );
}
