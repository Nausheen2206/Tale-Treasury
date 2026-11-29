import mongoose from "mongoose";
import dns from "node:dns";

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/myapp";
    try {
      await mongoose.connect(mongoUri);
    } catch (error) {
      if (error.code !== "ECONNREFUSED" || error.syscall !== "querySrv") {
        throw error;
      }

      console.warn("System DNS refused the Atlas SRV lookup; retrying with Google Public DNS.");
      dns.setServers(["8.8.8.8", "8.8.4.4"]);
      await mongoose.connect(mongoUri);
    }
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectDB;