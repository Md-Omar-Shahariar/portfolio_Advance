import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISection extends Document {
  title: string;
  slug: string;
  content?: string;
  imageUrl?: string;
  order?: number;
}

const SectionSchema = new Schema<ISection>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    content: { type: String },
    imageUrl: { type: String },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Section: Model<ISection> = mongoose.models.Section || mongoose.model<ISection>("Section", SectionSchema);

export default Section;
