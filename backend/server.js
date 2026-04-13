const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

app.get("/applications", (req, res) => {
  const sql = "SELECT * FROM applications ORDER BY id DESC";
  db.query(sql, (err, result) => {
    if (err) {
      console.log("GET APPLICATIONS ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.get("/applications/:id", (req, res) => {
  const sql = "SELECT * FROM applications WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.log("GET ONE APPLICATION ERROR:", err);
      return res.status(500).send(err);
    }
    if (result.length === 0) {
      return res.status(404).json({ message: "Application not found" });
    }
    res.json(result[0]);
  });
});

app.post("/applications", (req, res) => {
  const {
    app_name,
    category,
    version,
    dependencies,
    tags,
    description,
    is_frequently_updated
  } = req.body;

  const sql = `
    INSERT INTO applications
    (app_name, category, version, old_version, new_version, update_date, is_frequently_updated, dependencies, tags, usage_count, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      app_name,
      category,
      version,
      is_frequently_updated ? version : null,
      is_frequently_updated ? version : null,
      is_frequently_updated ? new Date() : null,
      is_frequently_updated ? 1 : 0,
      dependencies || "",
      tags || "",
      0,
      description || ""
    ],
    (err, result) => {
      if (err) {
        console.log("POST APPLICATION ERROR:", err);
        return res.status(500).send(err);
      }
      res.json(result);
    }
  );
});

app.put("/applications/:id", (req, res) => {
  const {
    app_name,
    category,
    version,
    old_version,
    new_version,
    update_date,
    is_frequently_updated,
    dependencies,
    tags,
    usage_count,
    description
  } = req.body;

  const sql = `
    UPDATE applications
    SET app_name = ?, category = ?, version = ?, old_version = ?, new_version = ?, update_date = ?, is_frequently_updated = ?, dependencies = ?, tags = ?, usage_count = ?, description = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      app_name,
      category,
      version,
      old_version || null,
      new_version || null,
      update_date || null,
      is_frequently_updated ? 1 : 0,
      dependencies || "",
      tags || "",
      usage_count || 0,
      description || "",
      req.params.id
    ],
    (err, result) => {
      if (err) {
        console.log("PUT APPLICATION ERROR:", err);
        return res.status(500).send(err);
      }
      res.json(result);
    }
  );
});

app.put("/applications/update-version/:id", (req, res) => {
  const { new_version } = req.body;

  const getSql = "SELECT version FROM applications WHERE id = ?";
  db.query(getSql, [req.params.id], (err, result) => {
    if (err) {
      console.log("GET VERSION ERROR:", err);
      return res.status(500).send(err);
    }

    if (result.length === 0) {
      return res.status(404).json({ message: "Application not found" });
    }

    const previousVersion = result[0].version;

    const updateSql = `
      UPDATE applications
      SET old_version = ?, version = ?, update_date = CURDATE()
      WHERE id = ?
    `;

    db.query(updateSql, [previousVersion, new_version, req.params.id], (err2, result2) => {
      if (err2) {
        console.log("UPDATE VERSION ERROR:", err2);
        return res.status(500).send(err2);
      }
      res.json(result2);
    });
  });
});

app.delete("/applications/:id", (req, res) => {
  const sql = "DELETE FROM applications WHERE id = ?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.log("DELETE APPLICATION ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.get("/search", (req, res) => {
  const q = req.query.q || "";

  const sql = `
    SELECT * FROM applications
    WHERE app_name LIKE ?
       OR category LIKE ?
       OR version LIKE ?
       OR old_version LIKE ?
       OR new_version LIKE ?
       OR dependencies LIKE ?
       OR tags LIKE ?
       OR description LIKE ?
    ORDER BY id DESC
  `;

  db.query(
    sql,
    [
      `%${q}%`,
      `%${q}%`,
      `%${q}%`,
      `%${q}%`,
      `%${q}%`,
      `%${q}%`,
      `%${q}%`,
      `%${q}%`
    ],
    (err, result) => {
      if (err) {
        console.log("SEARCH ERROR:", err);
        return res.status(500).send(err);
      }
      res.json(result);
    }
  );
});

app.get("/filter", (req, res) => {
  const category = req.query.category || "";
  const tag = req.query.tag || "";

  let sql = "SELECT * FROM applications WHERE 1=1";
  const vals = [];

  if (category) {
    sql += " AND category LIKE ?";
    vals.push(`%${category}%`);
  }

  if (tag) {
    sql += " AND tags LIKE ?";
    vals.push(`%${tag}%`);
  }

  sql += " ORDER BY id DESC";

  db.query(sql, vals, (err, result) => {
    if (err) {
      console.log("FILTER ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.get("/analytics/most-used", (req, res) => {
  const sql = "SELECT id, app_name, usage_count FROM applications ORDER BY id ASC";
  db.query(sql, (err, result) => {
    if (err) {
      console.log("ANALYTICS ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.post("/applications/:id/open", (req, res) => {
  const id = req.params.id;

  db.query(
    "UPDATE applications SET usage_count = usage_count + 1 WHERE id = ?",
    [id],
    (err) => {
      if (err) {
        console.log("OPEN APP COUNT ERROR:", err);
        return res.status(500).send(err);
      }

      db.query(
        "SELECT app_name, app_url FROM applications WHERE id = ?",
        [id],
        (err2, result) => {
          if (err2) {
            console.log("OPEN APP URL ERROR:", err2);
            return res.status(500).send(err2);
          }

          if (result.length === 0) {
            return res.status(404).json({ message: "Application not found" });
          }

          const x = result[0];
          const url =
            x.app_url && x.app_url.trim() !== ""
              ? x.app_url
              : `https://www.google.com/search?q=${encodeURIComponent(
                  x.app_name + " official site"
                )}`;

          res.json({ url });
        }
      );
    }
  );
});

app.get("/recommend/:category", (req, res) => {
  const sql = `
    SELECT * FROM applications
    WHERE category = ?
    ORDER BY usage_count DESC, id DESC
    LIMIT 5
  `;
  db.query(sql, [req.params.category], (err, result) => {
    if (err) {
      console.log("RECOMMEND CATEGORY ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.get("/recommend/user/:tag", (req, res) => {
  const sql = `
    SELECT * FROM applications
    WHERE tags LIKE ?
    ORDER BY usage_count DESC, id DESC
    LIMIT 5
  `;
  db.query(sql, [`%${req.params.tag}%`], (err, result) => {
    if (err) {
      console.log("RECOMMEND TAG ERROR:", err);
      return res.status(500).send(err);
    }
    res.json(result);
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});