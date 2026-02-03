import "../styles/projects.css";
export default function ProjectsScreen() {
  return (
    <section className="profile">
      <h1>PROJECTS</h1>

      <div className="block">
        <h2>SSUD TRACKING APP</h2>
        <p>
          Cross-platform React Native app used to process government documents
          across multiple offices. Built dashboards, credit usage reports,
          CSV/Excel exports, and optimized FlashList performance.
        </p>
      </div>

      <div className="block">
        <h2>ANDROID HEART-RATE MONITOR</h2>
        <p>
          Android app that measures heart rate using camera-based image
          processing. Implemented algorithms in Java and focused on UI/UX.
        </p>
      </div>

      <div className="block">
        <h2>HEALTHCARE INFORMATION SYSTEM</h2>
        <p>
          Django-based system with unique HCI IDs, secure UI, and responsive
          frontend using Bootstrap.
        </p>
      </div>
    </section>

    
  );
  
}
