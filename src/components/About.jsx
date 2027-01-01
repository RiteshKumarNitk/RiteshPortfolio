import Reveal from "./Reveal.jsx";

const EXPERIENCE_POINTS = [
  "Implemented eKYC verification workflows for JDA officials across web portals and mobile applications, streamlining digital verification and approval processes.",
  "Developed GIS-based infrastructure management solutions, including road information management systems (RIMS) and interactive mapping integrations.",
  "Built RESTful APIs, optimized SQL queries and stored procedures, and implemented role-based access control (RBAC) to improve performance, security, and data management.",
  "Delivered citizen & official platforms including Samadhan Portal, JDA Mobile App, FIMS, Officers Dashboard, TreeGo, Scheme Transfer, Guard Attendance, and JDA Website Maintenance & Showcase Pages.",
];

const EDUCATION = [
  ["MCA", "NIT Karnataka (NITK), Surathkal", "2021"],
  ["BCA", "University Maharaja College, Jaipur", "2018"],
];

const ACHIEVEMENTS = [
  "1st Place — Coding Challenge, Udgam Tech Fest (2019)",
  "Team Leader, Media & Coverage — IGNITE'19 (All India MCA Meet)",
  "Participant — Techno Milenge, Manipal Institute of Technology",
];

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="section__inner">
        <Reveal variant="mask">
          <h2 className="about__headline">
            I LIKE BUILDING
            <br />
            THINGS THAT
            <br />
            MAKE SENSE.
          </h2>
        </Reveal>

        <div className="about__body">
          <Reveal delay={80} className="about__story">
            <p>
              I'm a Full Stack Software Engineer with 4.5+ years of experience
              building enterprise web and mobile applications using C#, ASP.NET
              Core, ASP.NET MVC, React.js, Angular, Next.js, and SQL Server.
            </p>
            <p>
              At E Connect Pvt. Ltd. Solution, I've built mission-critical
              platforms for the Jaipur Development Authority (JDA) alongside
              independent full-stack and mobile products — focused on clean
              REST APIs, database query optimization, RBAC, and GIS integration.
            </p>
            <p className="about__sign">— RITESH</p>
          </Reveal>

          <Reveal delay={140} className="about__meta">
            <div className="about__meta-row">
              <span>ROLE</span>
              <strong>SOFTWARE DEVELOPMENT ENGINEER</strong>
            </div>
            <div className="about__meta-row">
              <span>EXPERIENCE</span>
              <strong>4.5+ YEARS · APR 2022 – PRESENT</strong>
            </div>
            <div className="about__meta-row">
              <span>COMPANY</span>
              <strong>E CONNECT PVT. LTD. SOLUTION</strong>
            </div>
            <div className="about__meta-row">
              <span>LOCATION</span>
              <strong>JAIPUR, INDIA</strong>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="about__exp">
          <div className="about__exp-head">
            <div>
              <span className="about__cv-label">WORK EXPERIENCE</span>
              <h3 className="about__exp-role">
                Software Development Engineer — E Connect Pvt. Ltd. Solution
              </h3>
            </div>
            <span className="about__exp-period">APR 2022 – PRESENT · PROJECTS FOR JDA</span>
          </div>
          <div className="about__exp-links">
            <a
              href="/Ritesh_Kumar_Resume.pdf"
              download="Ritesh_Kumar_Resume.pdf"
              className="text-link"
            >
              DOWNLOAD RESUME PDF ↓
            </a>
          </div>
          <ul className="about__exp-list">
            {EXPERIENCE_POINTS.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100} className="about__cv">
          <div className="about__cv-col">
            <span className="about__cv-label">EDUCATION</span>
            {EDUCATION.map(([degree, school, year]) => (
              <div className="about__cv-row" key={degree}>
                <strong>{degree}</strong>
                <span>{school}</span>
                <em>{year}</em>
              </div>
            ))}
          </div>
          <div className="about__cv-col">
            <span className="about__cv-label">ACHIEVEMENTS</span>
            {ACHIEVEMENTS.map((a) => (
              <div className="about__cv-row about__cv-row--text" key={a}>
                <span>{a}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
