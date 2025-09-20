import { useEffect, useState } from "react";
import api from "../api/axios";

export default function ProfilePage() {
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

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/profile", { withCredentials: true })
      .then(res => {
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
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false); // <-- add this
    });
  }, []);

  const handleChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    try {
      const res = await api.put("/profile", {
        ...profile,
        education: profile.education || [],
        experience: profile.experience || [],
        certifications: profile.certifications || [],
        objective: profile.objective || "",
    }, { withCredentials: true });
      setProfile(res.data);
      alert("Profile updated!");
    } catch (err) {
      console.error(err);
      alert("Error saving profile");
    }
  };

  if (loading) return <div>Loading...</div>;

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
          Edit Profile
        </h1>
        <p style={{
          fontSize: "1.1rem",
          fontWeight: 400,
          maxWidth: 600,
          margin: "0 auto 16px auto"
        }}>
          Update your personal and professional details.
        </p>
      </header>
      <div className="container mt-5">
        {/* ...your existing profile card... */}
        <div className="card p-4 shadow mb-4" style={{ maxWidth: 600, margin: "0 auto" }}>
            <h2 className="mb-4">Edit Profile</h2>
            <div className="mb-3">
                <label>Name</label>
                <input className="form-control" name="name" value={profile.name || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label>Bio</label>
                <textarea className="form-control" name="bio" value={profile.bio || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label>Skills (comma separated)</label>
                <input className="form-control" name="skills" value={profile.skills || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label>Website</label>
                <input className="form-control" name="website" value={profile.website || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label>GitHub</label>
                <input className="form-control" name="github" value={profile.github || ""} onChange={handleChange} />
            </div>
            <div className="mb-3">
                <label>LinkedIn</label>
                <input className="form-control" name="linkedin" value={profile.linkedin || ""} onChange={handleChange} />
            </div>
            <button className="btn btn-primary mt-3" onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}


