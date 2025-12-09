import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProfile extends Document {
  headline?: string;
  bio?: string;
  avatarUrl?: string;
  location?: string;
  resumeUrl?: string;
  tags: string[];
}

const ProfileSchema = new Schema<IProfile>(
  {
    headline: String,
    bio: String,
    avatarUrl: String,
    location: String,
    resumeUrl: String,
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

const Profile: Model<IProfile> = mongoose.models.Profile || mongoose.model<IProfile>("Profile", ProfileSchema);

export default Profile;
