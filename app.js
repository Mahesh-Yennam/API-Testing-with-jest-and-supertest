const express = require("express");

const app = express();

app.use(express.json());

let users = [
  {
    id: 1,
    name: "Madhu",
  },
];

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
  });
});

app.post("/users", (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({
      message: "Name required",
    });
  }

  res.status(201).json({
    name,
  });

  users.push({ id: users[users.length].id + 1, name });
});

app.get("/search", (req, res) => {
  const { name } = req.query;

  res.json({
    name,
  });
});

app.get("/users", (req, res) => {
  res.status(200).json({
    users,
  });
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  res.status(200).json({
    id: req.params.id,
    name: user.name,
  });
});

app.delete("/users/:id", (req, res) => {
  const index = users.findIndex((user) => user.id == req.params.id);
  if (index !== -1) {
    console.log("inside deletion");
    users.splice(index, 1); // Removes 1 element at the found index
  }
  res.json({ message: "deleted user" });
});

module.exports = app;
