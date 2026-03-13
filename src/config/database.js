import mongoose, { connect } from "mongoose";

async function connectToDb() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("connected to database");
}

 
export default connectToDb
