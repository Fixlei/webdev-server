import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("enrollmentModel", schema);
export default model;
