import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditApp() {
  const { id } = useParams();
  const nav = useNavigate();

  const [f, setF] = useState({
    app_name: "",
    category: "",
    version: "",
    dependencies: "",
    tags: "",
    usage_count: 0,
    description: "",
    app_url: ""
  });

  useEffect(() => {
    axios.get(`http://localhost:5000/applications/${id}`).then((res) => {
      setF(res.data);
    });
  }, [id]);

  const hf = (e) => {
    setF({ ...f, [e.target.name]: e.target.value });
  };

  const sf = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/applications/${id}`, f);
    alert("Application updated");
    nav("/view");
  };

  return (
    <div>
      <h2>Edit App</h2>
      <form onSubmit={sf}>
        <input name="app_name" placeholder="Name" value={f.app_name} onChange={hf} />
        <br />

        <input name="category" placeholder="Category" value={f.category} onChange={hf} />
        <br />

        <input name="version" placeholder="Version" value={f.version} onChange={hf} />
        <br />

        <input name="dependencies" placeholder="Dependencies" value={f.dependencies} onChange={hf} />
        <br />

        <input name="tags" placeholder="Tags" value={f.tags} onChange={hf} />
        <br />

        <input name="description" placeholder="Description" value={f.description} onChange={hf} />
        <br />

        <input name="app_url" placeholder="Application URL" value={f.app_url} onChange={hf} />
        <br />

        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default EditApp;