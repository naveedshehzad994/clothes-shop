import mongoose from "mongoose";
import config from "./Config.js";

const ConnectDb =async () => {
 await mongoose.connect(config.MONGO_url);
  console.log("Db is connected");
};

export default ConnectDb
