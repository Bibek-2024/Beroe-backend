// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// import authRoutes from "./routes/authRoutes.js";

// dotenv.config();

// const app = express();

// app.use(cors());

// app.use(express.json());

// app.use("/api/auth", authRoutes);

// app.get("/", (req, res) => {
//   res.send("Backend Running...");
// });

// const PORT = process.env.PORT || 4001;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

// HARD CODED USER
const USER_DATA = {
  username: "bibek",
  password: "admin123",
};

// LOGIN API
app.post("/api/auth/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // VALIDATION
    if (username !== USER_DATA.username || password !== USER_DATA.password) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    // JWT TOKEN
    const token = jwt.sign(
      {
        username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      },
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        username,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// TEST API
app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});

const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
