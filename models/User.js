import mongoose from "mongoose";

// Schéma User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: Number,
  email: {
    type: String,
    required: true,
    unique: true
  }
});

// Export du modèle
export default mongoose.model("User", userSchema);