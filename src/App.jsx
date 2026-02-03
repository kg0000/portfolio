import { useState } from "react";
import "./App.css";
import "./index.css";
import AboutScreen from "./screens/AboutScreen";
import ContactScreen from "./screens/ContactScreen";
import ProjectsScreen from "./screens/ProjectsScreen";
const TABS = ["HOME", "ABOUT", "PROJECTS", "CONTACT"];

export default function App() {
  const [activeTab, setActiveTab] = useState("HOME");

  const openResume = () => {
    window.open("/KshitijaGhugareResume2025.pdf", "_blank");
  };

  return (
    <div className="app">
      {/* Tabs / HUD */}
      <nav className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* HOME */}
      {activeTab === "HOME" && (
        <section className="home">
          <h1 className="exe-link" onClick={openResume}>
            KSHITIJA.exe
          </h1>
          <p>Full-Stack Engineer • React • React Native</p>
         
        </section>
      )}

      

      {activeTab === "PROJECTS" && <ProjectsScreen />}
      {activeTab === "ABOUT" && <AboutScreen />}
      {activeTab === "CONTACT" && <ContactScreen />}
    </div>
  );
}
