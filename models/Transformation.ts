import mongoose, { Document, Schema } from "mongoose";

export interface ITransformation extends Document {
  name: string;
  title: string;
  beforeImage: string;
  afterImage: string;
  createdAt: Date;
  updatedAt: Date;
}

const TransformationSchema = new Schema<ITransformation>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    beforeImage: {
      type: String,
      required: [true, "Before image URL is required"],
    },
    afterImage: {
      type: String,
      required: [true, "After image URL is required"],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Transformation ||
  mongoose.model<ITransformation>("Transformation", TransformationSchema);
