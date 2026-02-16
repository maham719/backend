import mongoose from "mongoose";
import ENV from '../constants/index.js'
const connectDB = async () => {
  try {
    await mongoose.connect(
      `mongodb+srv://${ENV.DB_USER}:${ENV.DB_PASSWORD}@mahamcluster.hkmzvsj.mongodb.net/${ENV.DB_NAME}?appName=mahamcluster`
    );

    console.log("db connected");
  } catch (error) {
    console.error("db is not connected:", error.message);
    process.exit(1);
  }
};

export default connectDB;