import Reveal from "./Reveal.jsx";

const EDUCATION = [
  ["MCA", "NIT Karnataka (NITK), Surathkal", "2021"],
  ["BCA", "University Maharaja College, Jaipur", "2018"],
];

const ACHIEVEMENTS = [
  "1st place — coding challenge, Udgam Tech Fest (2019)",
  "Team Leader, Media & Coverage — IGNITE'19 All India MCA Meet, trophy winner",
  "Participant — Techno Milenge Tech Fest, Manipal Institute of Technology",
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
              I've spent the last four years building enterprise and government
              platforms at E-Connect India — citizen portals, mobile apps, GIS
              systems, and the operations platforms behind them. More than ten
              production applications, serving 10,000+ citizens across Jaipur.
            </p>
            <p>
              The through-line is always the same: find the real problem, then
              build the simplest thing that solves it properly. Government work
              taught me that systems live or die on clarity — roles, workflows,
              and records that everyone can trust.
            </p>
            <p className="about__sign">— RITESH</p>
          </Reveal>

          <Reveal delay={140} className="about__meta">
            <div className="about__meta-row">
              <span>ROLE</span>
              <strong>FULL-STACK SOFTWARE ENGINEER</strong>
            </div>
            <div className="about__meta-row">
              <span>FOCUS</span>
              <strong>GOVTECH · ENTERPRISE · MOBILE</strong>
            </div>
            <div className="about__meta-row">
              <span>LOCATION</span>
              <strong>JAIPUR, INDIA</strong>
            </div>
            <div className="about__meta-row">
              <span>PRINCIPLE</span>
              <strong>SIMPLEST THING THAT WORKS</strong>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="about__cv">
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