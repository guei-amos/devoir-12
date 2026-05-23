import mongoose from "mongoose";

// Connexion à MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connecté avec succès");
  } catch (error) {
    console.log("Erreur de connexion MongoDB:", error);
    process.exit(1);
  }
};

export default connectDB;