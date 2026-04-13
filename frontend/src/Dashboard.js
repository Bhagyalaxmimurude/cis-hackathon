import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/applications").then((res) => {
      setApps(res.data);
    });
  }, []);

  const totalApps = apps.length;

  const totalCategories = new Set(apps.map((x) => x.category)).size;

  const mostUsedApp =
    apps.length > 0
      ? [...apps].sort((a, b) => b.usage_count - a.usage_count)[0]
      : null;

  const recentApps = apps.slice(0, 3);

  return (
    <div>
      <h2 style={{ color: "white", textAlign: "center" }}>
        🚀 Cloud Application Dashboard
      </h2>

      {/* Stats */}
      <div className="dashboard-grid">
        <div className="stat-box blue">
          Total Apps <br /> <b>{totalApps}</b>
        </div>

        <div className="stat-box green">
          Categories <br /> <b>{totalCategories}</b>
        </div>

        <div className="stat-box orange">
          Most Used <br />{" "}
          <b>{mostUsedApp ? mostUsedApp.app_name : "No data"}</b>
        </div>

        <div className="stat-box purple">
          Status <br /> <b>Active</b>
        </div>
      </div>

      {/* Recent Apps */}
      <h3 style={{ marginTop: "20px", color: "white" }}>
        📌 Recently Added Apps
      </h3>

      <div className="dashboard-grid">
        {recentApps.map((x) => (
          <div key={x.id} className="card">
            <h3>{x.app_name}</h3>
            <p>Category: {x.category}</p>
            <p>Version: {x.version}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;