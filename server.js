import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import User from "./models/User.js";

// Charger .env
dotenv.config();

// Connexion DB
connectDB();

// Initialiser Express
const app = express();

// Middleware pour lire JSON
app.use(express.json());

/* 
   ROUTE GET - tous les users
 */
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* 
   ROUTE POST - créer user
 */
app.post("/users", async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.json(savedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* 
   ROUTE PUT - modifier user
 */
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* 
   ROUTE DELETE - supprimer user
 */
app.delete("/users/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    res.json(deletedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});

/* 
   Lancer serveur
 */
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});