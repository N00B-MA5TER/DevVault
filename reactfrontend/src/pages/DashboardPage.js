import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();

  // Profile state
  const [profile, setProfile] = useState({
    name: "",
    bio: "",
    skills: "",
    website: "",
    github: "",
    linkedin: "",
    objective: "",
    education: [],
    experience: [],
    certifications: [],
  });
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [editingProfile, setEditingProfile] = useState(false);

  // Project state
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    tech_stack: "",
    github: "",
  });

  // Fetch Profile
  useEffect(() => {
    api
      .get("/profile", { withCredentials: true })
      .then((res) => {
        setProfile({
          name: res.data.name || "",
          bio: res.data.bio || "",
          skills: res.data.skills || "",
          website: res.data.website || "",
          github: res.data.github || "",
          linkedin: res.data.linkedin || "",
          objective: res.data.objective || "",
          education: res.data.education || [],
          experience: res.data.experience || [],
          certifications: res.data.certifications || [],
        });
        setLoadingProfile(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadingProfile(false);
        if (err.response?.status === 401) navigate("/login");
      });
  }, [navigate]);

  // Fetch Projects
  useEffect(() => {
    api
      .get("/projects", { withCredentials: true })
      .then((res) => {
        setProjects(res.data);
        setLoadingProjects(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadingProjects(false);
        if (err.response?.status === 401) navigate("/login");
      });
  }, [navigate]);

  // Profile save
  const handleSaveProfile = async () => {
    try {
      await api.put("/profile", {
        ...profile,
        education: profile.education || [],
        experience: profile.experience || [],
        certifications: profile.certifications || [],
        objective: profile.objective || "",
        skills: profile.skills || "",
        website: profile.website || "",
        github: profile.github || "",
        linkedin: profile.linkedin || "",
      }, {
        withCredentials: true,
      });
      setEditingProfile(false);
    } catch (err) {
      console.error(err);
    }
  };

  // Project add
  const handleAddProject = async () => {
    try {
      const res = await api.post("/projects", newProject, {
        withCredentials: true,
      });
      setProjects([...projects, res.data]);
      setNewProject({ title: "", description: "", tech_stack: "", github: "" });
    } catch (err) {
      console.error(err);
    }
  };

  // Project delete
  const handleDeleteProject = async (id) => {
    try {
      await api.delete(`/projects/${id}`, {
        withCredentials: true,
      });
      setProjects(projects.filter((p) => p.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f7fa 0%, #f8fcfa 100%)",
      display: "flex",
      flexDirection: "column"
    }}>
      <header style={{
        padding: "48px 0 24px 0",
        textAlign: "center",
        background: "linear-gradient(90deg, #009688 0%, #26c6da 100%)",
        color: "#fff",
        borderBottomLeftRadius: 48,
        borderBottomRightRadius: 48,
        boxShadow: "0 4px 32px rgba(0,150,136,0.08)"
      }}>
        <h1 style={{
          fontSize: "2.5rem",
          fontWeight: 800,
          letterSpacing: "2px",
          marginBottom: 12,
          fontFamily: "'Inter', sans-serif"
        }}>
          Dashboard
        </h1>
        <p style={{
          fontSize: "1.1rem",
          fontWeight: 400,
          maxWidth: 600,
          margin: "0 auto 16px auto"
        }}>
          Manage your profile and showcase your projects.
        </p>
      </header>
      <div className="container mt-4">
        {/* ...your existing dashboard content... */}
        {/* Profile Section */}
        <div className="card shadow mb-5" style={{ borderLeft: "6px solid #009688", background: "#fafdff" }}>
        <div className="d-flex align-items-center mb-3">
        <span style={{
          display: "inline-block",
          width: 32,
          height: 32,
          background: "#009688",
          color: "#fff",
          borderRadius: "50%",
          textAlign: "center",
          lineHeight: "32px",
          fontWeight: 700,
          marginRight: 12,
          marginTop: 10,
          marginLeft: 10,
          fontSize: 20
        }}>👤</span>
        <h2 className="mb-0" style={{ color: "#009688" , marginTop: "10px"}}>My Profile</h2>
        </div>
        {loadingProfile ? (
          <p>Loading profile...</p>
        ) : (
          <div className="card p-3 mb-4">
            {editingProfile ? (
              <>
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Bio</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={profile.bio}
                    onChange={(e) =>
                      setProfile({ ...profile, bio: e.target.value })
                    }
                  />
                </div>
                <button className="btn btn-success me-2" onClick={handleSaveProfile}>
                  Save
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => setEditingProfile(false)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <h4>{profile.name || "No name set"}</h4>
                <p>{profile.bio || "No bio yet."}</p>
                <button
                  className="btn btn-primary"
                  onClick={() => setEditingProfile(true)}
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>
        )}
        </div>
        {/* Projects Section */}
        <div className="card shadow mb-4" style={{ borderLeft: "6px solid #00796b", background: "#f8fcfa" }}>
      <div className="d-flex align-items-center mb-3">
        <span style={{
          display: "inline-block",
          width: 32,
          height: 32,
          background: "#00796b",
          color: "#fff",
          borderRadius: "50%",
          textAlign: "center",
          lineHeight: "32px",
          fontWeight: 700,
          marginRight: 12,
          marginTop: 10,
          marginLeft: 10,
          fontSize: 20
        }}>💼</span>
        <h2 className="mb-0" style={{ color: "#00796b", marginTop: "10px" }}>My Projects</h2>
      </div>
        <div className="card p-3 mb-4">
          <h5>Add New Project</h5>
          <div className="row g-2">
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Title"
                value={newProject.title}
                onChange={(e) =>
                  setNewProject({ ...newProject, title: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Description"
                value={newProject.description}
                onChange={(e) =>
                  setNewProject({ ...newProject, description: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="Tech stack (comma separated)"
                value={newProject.tech_stack}
                onChange={(e) =>
                  setNewProject({ ...newProject, tech_stack: e.target.value })
                }
              />
            </div>
            <div className="col-md-3">
              <input
                type="text"
                className="form-control"
                placeholder="GitHub Link"
                value={newProject.github}
                onChange={(e) =>
                  setNewProject({ ...newProject, github: e.target.value })
                }
              />
            </div>
          </div>
          <button className="btn btn-success mt-2" onClick={handleAddProject}>
            Add Project
          </button>
        </div>

        {loadingProjects ? (
          <p>Loading projects...</p>
        ) : projects.length === 0 ? (
          <p>No projects yet.</p>
        ) : (
          <div className="row">
            {projects.map((p) => (
              <div className="col-md-4" key={p.id}>
                <div className="card mb-3 p-3">
                  <h5>{p.title}</h5>
                  <p>{p.description}</p>
                  <small>Tech: {p.tech_stack}</small>
                  <br />
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                  <button
                    className="btn btn-danger btn-sm mt-2"
                    onClick={() => handleDeleteProject(p.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
