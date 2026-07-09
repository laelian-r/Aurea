require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Route de test
app.get("/api", (req, res) => {
	res.json({ message: "Hello from backend!" });
});

// Démarrer le serveur
app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
});
