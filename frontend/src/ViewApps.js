import { useEffect, useState } from "react";
import axios from "axios";

function ViewApps() {
  const [d, setD] = useState([]);
  const [q, setQ] = useState("");

  const getApps = async () => {
    try {
      const r = await axios.get("http://localhost:5000/applications");
      setD(r.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getApps();
  }, []);

  const delApp = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/applications/${id}`);
      getApps();
    } catch (err) {
      console.log(err);
    }
  };

  const openApp = async (id) => {
    try {
      const r = await axios.post(`http://localhost:5000/applications/${id}/open`);
      window.open(r.data.url, "_blank");
      getApps();
    } catch (err) {
      console.log(err);
    }
  };

  const updateApp = async (id, newVersion) => {
    try {
      await axios.put(`http://localhost:5000/applications/update-version/${id}`, {
        new_version: newVersion
      });
      alert("App updated successfully");
      getApps();
    } catch (err) {
      console.log(err);
      alert("Error updating app");
    }
  };

  const fil = d.filter((x) => {
    const z = q.toLowerCase();
    return (
      (x.app_name || "").toLowerCase().includes(z) ||
      (x.category || "").toLowerCase().includes(z) ||
      (x.tags || "").toLowerCase().includes(z)
    );
  });

  return (
    <div className="page-wrap">
      <div className="glass-card">
        <h2>View Applications</h2>

        <input
          type="text"
          placeholder="Search by app, category, tags"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="search-input"
        />

        <div className="apps-grid">
          {fil.map((x) => {
            const showUpdate =
              x.is_frequently_updated === 1 &&
              x.new_version &&
              x.new_version !== x.version;

            return (
              <div className="app-card" key={x.id}>
                <h3>{x.app_name}</h3>
                <p><b>Category:</b> {x.category}</p>
                <p><b>Version:</b> {x.version}</p>
                <p><b>Dependencies:</b> {x.dependencies}</p>
                <p><b>Tags:</b> {x.tags}</p>
                <p><b>Usage Count:</b> {x.usage_count}</p>
                <p><b>Description:</b> {x.description}</p>

                {x.is_frequently_updated === 1 && (
                  <div className="version-box">
                    <p><b>Old Version:</b> {x.old_version || "-"}</p>
                    <p><b>Released Version:</b> {x.new_version || "-"}</p>
                    <p><b>Release Date:</b> {x.update_date ? String(x.update_date).slice(0, 10) : "-"}</p>

                    {showUpdate && (
                      <button onClick={() => updateApp(x.id, x.new_version)}>
                        Update
                      </button>
                    )}
                  </div>
                )}

                <div className="btn-group">
                  <button onClick={() => openApp(x.id)}>Open App</button>
                  <button onClick={() => delApp(x.id)}>Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ViewApps;