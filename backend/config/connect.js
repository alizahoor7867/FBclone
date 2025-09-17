import mongoose from "mongoose";
export const ConnectDb = async () => {
  await mongoose.connect(process.env.MONGO_URL);
  console.log(`conection succesfull ${mongoose.connection.host.yellow}` );
};
