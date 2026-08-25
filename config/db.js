import mongoose from "mongoose";

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const connectDB = async () => {
  try {
    const con = await mongoose.connect(process.env.DB_URI);
    console.log("DB Connected " + con.connection.host);
  } catch (err) {
    console.log("Error While Connecting To DB " + err);

    process.exit();
  }
};

export default connectDB;
