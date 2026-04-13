import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Dashboard from "./Dashboard";
import AddApp from "./AddApp";
import ViewApps from "./ViewApps";
import EditApp from "./EditApp";
import Analytics from "./Analytics";
import Recommend from "./Recommend";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Cloud App Catalog</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/">Dashboard</Link> |{" "}
          <Link to="/add">Add App</Link> |{" "}
          <Link to="/view">View Apps</Link> |{" "}
          <Link to="/analytics">Analytics</Link> |{" "}
          <Link to="/recommend">Recommend</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddApp />} />
          <Route path="/view" element={<ViewApps />} />
          <Route path="/edit/:id" element={<EditApp />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/recommend" element={<Recommend />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;