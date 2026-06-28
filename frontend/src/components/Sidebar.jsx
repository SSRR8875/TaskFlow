import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="sidebar">

      <h2 className="logo">🚀 TaskFlow</h2>

      <Link to="/dashboard">🏠 Dashboard</Link>

      <Link to="/projects">📁 Projects</Link>

      <Link to="/tasks">✅ Tasks</Link>

      <button onClick={logout}>
        🚪 Logout
      </button>

    </div>
  );
}

export default Sidebar;