import { useState } from "react";
import axios from "axios";

function AddApp() {
  const [f, setF] = useState({
    app_name: "",
    category: "",
    version: "",
    dependencies: "",
    tags: "",
    description: "",
    is_frequently_updated: false
  });

  const ch = (e) => {
    const { name, value, type, checked } = e.target;
    setF({ ...f, [name]: type === "checkbox" ? checked : value });
  };

  const sub = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/applications", f);
      alert("Application added successfully");
      setF({
        app_name: "",
        category: "",
        version: "",
        dependencies: "",
        tags: "",
        description: "",
        is_frequently_updated: false
      });
    } catch (err) {
      console.log(err);
      alert("Error adding application");
    }
  };

  return (
    <div className="page-wrap">
      <div className="glass-card form-card">
        <h2>Add Application</h2>

        <form onSubmit={sub}>
          <input
            type="text"
            name="app_name"
            placeholder="App Name"
            value={f.app_name}
            onChange={ch}
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={f.category}
            onChange={ch}
            required
          />

          <input
            type="text"
            name="version"
            placeholder="Current Version"
            value={f.version}
            onChange={ch}
            required
          />

          <input
            type="text"
            name="dependencies"
            placeholder="Dependencies"
            value={f.dependencies}
            onChange={ch}
          />

          <input
            type="text"
            name="tags"
            placeholder="Tags"
            value={f.tags}
            onChange={ch}
          />

          <textarea
            name="description"
            placeholder="Description"
            value={f.description}
            onChange={ch}
            rows="4"
          />

          <label className="check-row">
            <input
              type="checkbox"
              name="is_frequently_updated"
              checked={f.is_frequently_updated}
              onChange={ch}
            />
            <span>Frequently Updated App</span>
          </label>

          <button type="submit">Add App</button>
        </form>
      </div>
    </div>
  );
}

export default AddApp;