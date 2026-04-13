import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function Analytics() {
  const [d, setD] = useState([]);

  const getData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/analytics/most-used");
      setD(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const chartData = d.map((x) => ({
    name: x.app_name,
    count: x.usage_count
  }));

  return (
    <div className="page-wrap">
      <div className="glass-card">
        <h2>Application Usage Analytics</h2>

        <div className="chart-box line-chart-box">
          <ResponsiveContainer width="100%" height={420}>
            <LineChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 10, bottom: 70 }}
            >
              <CartesianGrid stroke="rgba(255,255,255,0.15)" />
              <XAxis
                dataKey="name"
                angle={-25}
                textAnchor="end"
                interval={0}
                tick={{ fill: "white", fontSize: 13 }}
              />
              <YAxis tick={{ fill: "white", fontSize: 13 }} />
              <Tooltip
                contentStyle={{
                  background: "rgba(20,20,20,0.9)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "10px",
                  color: "white"
                }}
                labelStyle={{ color: "white" }}
              />
              <Line
                type="monotone"
                dataKey="count"
                stroke="#60a5fa"
                strokeWidth={4}
                dot={{ r: 6, fill: "#2563eb" }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default Analytics;