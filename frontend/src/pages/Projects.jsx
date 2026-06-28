import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/projects.css";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "../services/projectService";

function Projects() {

  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const loadProjects = async () => {
    const res = await getProjects();
    setProjects(res.data);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const addProject = async () => {

    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {

      if (editId) {

        await updateProject(editId, {
          title,
          description,
        });

        alert("Project Updated Successfully ✅");

      } else {

        await createProject({
          title,
          description,
        });

        alert("Project Added Successfully ✅");

      }

      setTitle("");
      setDescription("");
      setEditId(null);

      loadProjects();

    } catch (err) {

      alert("Something went wrong");

    }

  };

  const removeProject = async (id) => {

    if (window.confirm("Delete this project?")) {

      await deleteProject(id);

      loadProjects();

    }

  };

  const editProject = (project) => {

    setTitle(project.title);
    setDescription(project.description);
    setEditId(project._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  return (

    <div className="projects-page">

      <Sidebar />

      <div className="projects-content">

        <div className="projects-header">

          <h1>📁 Projects</h1>

          <input
            type="text"
            placeholder="🔍 Search Project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "260px",
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />

        </div>

        <div className="form-card">

          <input
            type="text"
            placeholder="Enter Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button
            className="add-btn"
            onClick={addProject}
          >
            {editId ? "💾 Update Project" : "+ Add Project"}
          </button>

        </div>

        <div className="project-grid">

          {projects
            .filter((project) =>
              project.title.toLowerCase().includes(search.toLowerCase())
            )
            .map((project) => (             
                 <div
                className="project-card"
                key={project._id}
              >

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px",
                  }}
                >

                  <button
                    onClick={() => editProject(project)}
                    style={{
                      background: "#f59e0b",
                      color: "white",
                      border: "none",
                      padding: "10px 18px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    ✏️ Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => removeProject(project._id)}
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            ))}

          {projects.filter((project) =>
            project.title.toLowerCase().includes(search.toLowerCase())
          ).length === 0 && (
            <h3>No Projects Found</h3>
          )}

        </div>

      </div>

    </div>

  );

}

export default Projects;