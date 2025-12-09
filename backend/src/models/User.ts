import mongoose, { Schema, Document, Model } from "mongoose";

export type UserRole = "admin" | "user";

export interface IUser extends Document {
  googleId: string;
  email: string;
  name?: string;
  picture?: string;
  role: UserRole;
}

const UserSchema = new Schema<IUser>(
  {
    googleId: { type: String, required: true, unique: true },
    email: { type: String, required: true },
    name: { type: String },
    picture: { type: String },
    role: { type: String, enum: ["admin", "user"], default: "user" },
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
