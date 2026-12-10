import mongoose from "mongoose";

export const dbConnect = async (uri) => {
  try {
    const connection = await mongoose.connect(uri);
    console.log("Database connected successfully!");
  } catch (error) {
    console.log("Error in db Connection:", error);
  }
};
