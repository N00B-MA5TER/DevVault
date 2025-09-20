import React, { useEffect, useRef, useState } from "react";
import api from "../api/axios";
import { useReactToPrint } from "react-to-print";

export default function ResumePage() {
  const [profile, setProfile] = useState(null);
  const [extra, setExtra] = useState({
    objective: "",
    education: [""],
    experience: [""],
    certifications: [""],
  });
  const resumeRef = useRef();

  useEffect(() => {
    api.get("/profile", { withCredentials: true })
      .then(res => {
        setProfile(res.data);
        setExtra({
            objective: res.data.objective || "",
            education: (res.data.education && res.data.education.length > 0) ? res.data.education : [],
            experience: (res.data.experience && res.data.experience.length > 0) ? res.data.experience : [],
            certifications: (res.data.certifications && res.data.certifications.length > 0) ? res.data.certifications : [],
      });
    })
      .catch(err => console.error(err));
  }, []);

  const handleExtraChange = e => {
    setExtra({ ...extra, [e.target.name]: e.target.value });
  };

  // Handler for list fields
  const handleListChange = (field, idx, value) => {
    const updated = [...extra[field]];
    updated[idx] = value;
    setExtra({ ...extra, [field]: updated });
  };

  const handleAddItem = (field) => {
    setExtra({ ...extra, [field]: [...extra[field], ""] });
  };

  const handleRemoveItem = (field, idx) => {
    const updated = extra[field].filter((_, i) => i !== idx);
    setExtra({ ...extra, [field]: updated });
  };

  const handleSave = async () => {
  try {
    await api.put("/profile", {
      ...profile,
      ...extra,
      education: extra.education.filter(e => e.trim() !== ""),
      experience: extra.experience.filter(e => e.trim() !== ""),
      certifications: extra.certifications.filter(e => e.trim() !== ""),
    }, { withCredentials: true });
    alert("Resume data saved!");
  } catch (err) {
    alert("Failed to save resume data");
    console.error(err);
  }
};

  const handlePrint = useReactToPrint({
    content: () => {
        console.log("resumeRef.current:", resumeRef.current);
        return resumeRef.current;
    },
    documentTitle: "Resume",
    onBeforeGetContent: () => {
        if (!profile) {
        alert("Resume is still loading!");
        return Promise.reject();
        }
        return Promise.resolve();
    }
});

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
          Resume Builder
        </h1>
        <p style={{
          fontSize: "1.1rem",
          fontWeight: 400,
          maxWidth: 600,
          margin: "0 auto 16px auto"
        }}>
          Create, edit, and download your professional resume.
        </p>
      </header>
      <div className="container mt-4">
        {/* ...your existing resume builder content... */}
        <h2>Resume Builder</h2>
      <div className="mb-3">
        <label>Objective</label>
        <textarea className="form-control" name="objective" value={extra.objective} onChange={handleExtraChange} />
      </div>
      <div className="mb-3">
        <label>Education</label>
        {extra.education.map((item, idx) => (
            <div key={idx} className="d-flex mb-1">
                <input
                    className="form-control"
                    value={item}
                    onChange={e => handleListChange("education", idx, e.target.value)}
                />
                <button type="button" className="btn btn-danger ms-2" onClick={() => handleRemoveItem("education", idx)}>-</button>
            </div>
        ))}
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleAddItem("education")}>Add</button>
      </div>
      <div className="mb-3">
        <label>Experience</label>
        {extra.experience.map((exp, idx) => (
          <div key={idx} className="d-flex mb-2">
            <input
              type="text"
              className="form-control"
              value={exp}
              onChange={(e) => handleListChange("experience", idx, e.target.value)}
            />
            <button className="btn btn-danger ms-2" onClick={() => handleRemoveItem("experience", idx)}>Remove</button>
          </div>
        ))}
        <button className="btn btn-primary" onClick={() => handleAddItem("experience")}>Add Experience</button>
      </div>
      <div className="mb-3">
        <label>Certifications</label>
        {extra.certifications.map((exp, idx) => (
          <div key={idx} className="d-flex mb-2">
            <input
              type="text"
              className="form-control"
              value={exp}
              onChange={(e) => handleListChange("certifications", idx, e.target.value)}
            />
            <button className="btn btn-danger ms-2" onClick={() => handleRemoveItem("certifications", idx)}>Remove</button>
          </div>
        ))}
        <button className="btn btn-primary" onClick={() => handleAddItem("certifications")}>Add Certification</button>
      </div>
      <button className="btn btn-primary mb-4" onClick={handleSave}>Save Resume Data</button>
      <button className="btn btn-success mb-4" onClick={handlePrint} disabled={!profile}>Download as PDF</button>
    <hr style={{borderColor:'#00796b'}} />        
      {/* Printable Resume */}
      <div ref={resumeRef} style={{
  padding: 32,
  background: "#fff",
  color: "#222",
  maxWidth: 800,
  margin: "2rem auto",
  fontFamily: "'Inter', serif",
  borderRadius: 16,
  boxShadow: "0 2px 16px rgba(0,150,136,0.10)",
  border: "1px solid #b2dfdb"
}}>
  {!profile ? (<div>Loading...</div>) : (
    <>
      {/* Accent bar and icon header */}
      <div style={{
        borderBottom: "4px solid #009688",
        marginBottom: 24,
        paddingBottom: 8,
        display: "flex",
        alignItems: "center"
      }}>
        <span style={{
          background: "#009688",
          color: "#fff",
          borderRadius: "50%",
          width: 40,
          height: 40,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 24,
          marginRight: 16
        }}>📄</span>
        <h1 style={{ margin: 0, color: "#009688" }}>{profile.name}</h1>
      </div>
      <div style={{ marginBottom: 16 }}>
        <span>{profile.email}</span> | <span>{profile.website}</span> | <span>{profile.github}</span> | <span>{profile.linkedin}</span>
      </div>
  <section style={{ marginBottom: "1.5rem" }}>
    <h3 className="mb-4" style={{ borderBottom: "1px solid #b2dfdb", paddingBottom: 4 }}>Objective</h3>
    <p>{extra.objective === "" ? <p className="text-muted">No objective added yet.</p> : extra.objective}</p>
  </section>
  <section style={{ marginBottom: "1.5rem" }}>
    <h3 className="mb-4" style={{ borderBottom: "1px solid #b2dfdb", paddingBottom: 4 }}>Bio</h3>
    <p>{profile.bio === "" ? <p className="text-muted">No bio added yet.</p> : profile.bio}</p>
  </section>
  <section style={{ marginBottom: "1.5rem" }}>
    <h3 className="mb-4" style={{ borderBottom: "1px solid #b2dfdb", paddingBottom: 4 }}>Skills</h3>
    <p>{profile.skills === "" ? <p className="text-muted">No skills added yet.</p> : profile.skills}</p>
  </section>
  <section style={{ marginBottom: "1.5rem" }}>
    <h3 className="mb-4" style={{ borderBottom: "1px solid #b2dfdb", paddingBottom: 4 }}>Education</h3>
    <ul>
      {extra.education.length === 0 ? <p className="text-muted">No education added yet.</p> : extra.education.map((e, i) => <li key={i}>{e}</li>)}
    </ul>
  </section>
  <section style={{ marginBottom: "1.5rem" }}>
    <h3 className="mb-4" style={{ borderBottom: "1px solid #b2dfdb", paddingBottom: 4 }}>Experience</h3>
    <ul>
      {extra.experience.length === 0 ? <p className="text-muted">No experience added yet.</p> : extra.experience.map((e, i) => <li key={i}>{e}</li>)}
    </ul>
  </section>
  <section style={{ marginBottom: "1.5rem" }}>
    <h3 className="mb-4" style={{ borderBottom: "1px solid #b2dfdb", paddingBottom: 4 }}>Certifications</h3>
    <ul>
      {extra.certifications.length === 0 ? <p className="text-muted">No certifications added yet.</p> : extra.certifications.map((c, i) => <li key={i}>{c}</li>)}
    </ul>
  </section>
          </>)}
</div>
      </div>
    </div>
  );
}


