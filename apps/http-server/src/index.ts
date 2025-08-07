import express from "express";
import { client } from "@repo/db/client";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from HTTP server!");
});

app.post("/signup", (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: "Missing username or password" });
    }

    const userExists = client.user.findFirst({
      where: {
        username,
      },
    });
    if (userExists !== null) {
      return res.status(400).json({ message: "User already exists" });
    }
    const user = client.user.create({
      data: {
        username,
        password,
      },
    });

    res.status(201).json({ message: "User created successfully!", data: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

app.listen(3000, () => {
  console.log("HTTP server listening on port 3000");
});
