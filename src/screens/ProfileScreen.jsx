export default function ProfileScreen() {
  return (
    <section className="profile">
      <h1>ABOUT</h1>

      <p className="meta">
        Kshitija Ghugare <br />
        <a href="https://linkedin.com" target="_blank">LinkedIn</a> <br />
        +91 7972067020 | kshitijaghugare34@gmail.com
      </p>

      <div className="block">
        <h2>PROFILE</h2>
        <p>
          Software Engineer focused on React Native and full-stack development.
          Builds scalable apps, clean APIs, and readable UIs. Optimizes first,
          ships second, breaks nothing (mostly).
        </p>
      </div>

      <div className="block">
        <h2>EDUCATION</h2>
        <p>
          Dr DY Patil SOET — B.E Computer (CGPA 8.86) <br />
          AISSMS Polytechnic — Diploma Computer (80%)
        </p>
      </div>

      <div className="block">
        <h2>EXPERIENCE</h2>
        <p>
          <strong>Ganitarth Technologies (2024–Present)</strong><br />
          React Native dashboards, credit reports, FlashList optimization,
          Prisma + MySQL backend work.
        </p>

        <p>
          <strong>Ganitarth Technologies (2023)</strong><br />
          AI data workflows, DocumentPro, Click2Tally optimizations.
        </p>

        <p>
          <strong>Persistent Systems</strong><br />
          Salesforce apps, Apex, LWC, SQL, Java, Agile delivery.
        </p>
      </div>

      <div className="block">
        <h2>SKILLS</h2>
        <p>
          React Native, TypeScript, Node.js, Prisma, MySQL, APIs, Git, Selenium,
          Salesforce, Android, Java
        </p>
      </div>
    </section>
  );
}
