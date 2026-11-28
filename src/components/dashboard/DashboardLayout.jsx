import { useState } from "react";
import { Outlet } from "react-router-dom";
import { getDemoSession, updateDemoUserProfile } from "../../services/demoAuth";
import { getMockProjects } from "../../services/projectData";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import "./Dashboard.css";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(() => getDemoSession());
  const [projects, setProjects] = useState(getMockProjects);

  const updateProject = (projectId, updater) => {
    setProjects((currentProjects) =>
      currentProjects.map((project) => {
        if (project.id !== projectId) return project;
        return typeof updater === "function" ? updater(project) : { ...project, ...updater };
      }),
    );
  };

  const handleUpdateUser = (updates) => {
    const nextUser = updateDemoUserProfile(updates);
    if (nextUser) setUser(nextUser);
    return nextUser;
  };

  return (
    <div className="dashboard-shell">
      <Sidebar
        user={user}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {sidebarOpen && (
        <button
          type="button"
          className="dashboard-sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close navigation"
        />
      )}

      <div className="dashboard-main">
        <Topbar user={user} onMenu={() => setSidebarOpen(true)} />
        <main className="dashboard-content">
          <Outlet
            context={{ user, updateUser: handleUpdateUser, projects, updateProject }}
          />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
