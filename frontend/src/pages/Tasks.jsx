import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import "../styles/tasks.css";
import { getProjects } from "../services/projectService";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../services/taskService";

function Tasks() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [status, setStatus] = useState("Pending");

  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [projects, setProjects] = useState([]);
const [selectedProject, setSelectedProject] = useState("");

  const loadTasks = async () => {

    const res = await getTasks();

    setTasks(res.data);

  };
  const loadProjects = async () => {

  const res = await getProjects();

  setProjects(res.data);

  if (res.data.length > 0) {
    setSelectedProject(res.data[0]._id);
  }

};

 useEffect(() => {

  loadTasks();

  loadProjects();

}, []);

  const addTask = async () => {

    if (!title || !description) {

      alert("Please fill all fields");

      return;

    }

    try {

      if (editId) {

        await updateTask(editId, {

          title,
          description,
          status,

        });

        alert("Task Updated Successfully ✅");

      } else {

        await createTask({

          title,
          description,
          status,
          dueDate: "2026-06-30",
          project: selectedProject

        });

        alert("Task Added Successfully ✅");

      }

      setTitle("");
      setDescription("");
      setStatus("Pending");
      setEditId(null);

      loadTasks();

    } catch (err) {

      alert("Something went wrong");

    }

  };

  const removeTask = async (id) => {

    if (window.confirm("Delete this task?")) {

      await deleteTask(id);

      loadTasks();

    }

  };

  const editTask = (task) => {

    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);

    setEditId(task._id);

    window.scrollTo({

      top: 0,
      behavior: "smooth",

    });

  };

  const changeStatus = async (task) => {

    const newStatus =
      task.status === "Pending"
        ? "Completed"
        : "Pending";

    await updateTask(task._id, {

      status: newStatus,

    });

    loadTasks();

  };

  return (

    <div className="tasks-page">

      <Sidebar />

      <div className="tasks-content">

        <div className="tasks-header">

  <h1>✅ Tasks</h1>

  <input
    type="text"
    placeholder="🔍 Search Task..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    className="search-box"
  />

</div>

        <div className="task-form">

          <input
            type="text"
            placeholder="Enter Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Enter Task Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <select
  value={selectedProject}
  onChange={(e) => setSelectedProject(e.target.value)}
>

  {projects.map((project) => (

    <option
      key={project._id}
      value={project._id}
    >
      {project.title}
    </option>

  ))}

</select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >

            <option>Pending</option>

            <option>Completed</option>

          </select>

          <button
            className="task-btn"
            onClick={addTask}
          >
            {editId ? "💾 Update Task" : "+ Add Task"}
          </button>

        </div>

        <div className="task-grid">

          {
          tasks.filter((task)=>
task.title.toLowerCase().includes(search.toLowerCase())
).length===0

              ? <h3>No Tasks Found</h3>

              :           tasks
.filter((task)=>
task.title.toLowerCase().includes(search.toLowerCase())
)
.map((task)=>
(

              <div
                className="task-card"
                key={task._id}
              >

                <h3>{task.title}</h3>

                <p>{task.description}</p>

                <span
                  onClick={() => changeStatus(task)}
                  style={{
                    background:
                      task.status === "Completed"
                        ? "#22c55e"
                        : "#f59e0b",
                    color: "white",
                    padding: "8px 15px",
                    borderRadius: "20px",
                    cursor: "pointer",
                    display: "inline-block",
                    marginTop: "10px",
                    fontWeight: "bold",
                  }}
                >
                  {task.status}
                </span>

                <br />
                <br />

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                  }}
                >

                  <button
                    onClick={() => editTask(task)}
                    style={{
                      background: "#2563eb",
                      color: "white",
                      border: "none",
                      padding: "10px 18px",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    ✏ Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => removeTask(task._id)}
                  >
                    🗑 Delete
                  </button>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </div>  );

}

export default Tasks;