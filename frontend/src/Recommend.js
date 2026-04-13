import { useState } from "react";
import axios from "axios";

function Recommend() {
  const [c, setC] = useState("");
  const [tag, setTag] = useState("");
  const [d1, setD1] = useState([]);
  const [d2, setD2] = useState([]);

  const gf = async () => {
    const r = await axios.get(`http://localhost:5000/recommend/${c}`);
    setD1(r.data);
  };

  const uf = async () => {
    const r = await axios.get(`http://localhost:5000/recommend/user/${tag}`);
    setD2(r.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "white" }}>Recommendations</h2>

      <h3 style={{ color: "white" }}>Category-Based Recommendation</h3>
      <input
        placeholder="Enter category"
        value={c}
        onChange={(e) => setC(e.target.value)}
      />
      <button onClick={gf}>Get</button>

      <br /><br />

      {d1.map((x) => (
        <div
          key={x.id}
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)",
            borderRadius: "15px",
            padding: "15px",
            margin: "12px 0",
            color: "white",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
          }}
        >
          <p style={{ color: "white", margin: 0 }}>
            {x.app_name} - {x.category} - {x.version}
          </p>
        </div>
      ))}

      <h3 style={{ color: "white", marginTop: "25px" }}>
        User-Based Recommendation (by interest tag)
      </h3>
      <input
        placeholder="Enter user interest tag"
        value={tag}
        onChange={(e) => setTag(e.target.value)}
      />
      <button onClick={uf}>Get</button>

      <br /><br />

      {d2.map((x) => (
        <div
          key={`u-${x.id}`}
          style={{
            background: "rgba(255,255,255,0.15)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)",
            borderRadius: "15px",
            padding: "15px",
            margin: "12px 0",
            color: "white",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
          }}
        >
          <p style={{ color: "white", margin: 0 }}>
            {x.app_name} - {x.category} - {x.version}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Recommend;