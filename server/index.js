import express from "express";
import cors from "cors";
import { nanoid } from "nanoid";
const app = express();
app.use(cors());
app.use(express.json());
const db = {};

app.post("/shorten", (req, res) => {
  const code = nanoid(5);
  db[code] = req.body.url;
  res.json({ shortUrl: `http://localhost:5000/${code}` });
});

app.get("/:code", (req, res) => {
  const url = db[req.params.code];
  if (!url) return res.status(404).send("Not found");
  res.redirect(url);
});

app.listen(5000, () => console.log("Server running"));
