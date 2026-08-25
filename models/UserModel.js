import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username   Required . . . "],
  },
  email: {
    type: String,
    required: [true, "Email  Required . . ."],
    unique: [true, "Email  Should Be Unique . . .  "],
  },
  phone: {
    type: String,
  },
  role: {
    type: String,
    default: "user",
    enum: ["user", "admin", "manager"],
    require: [true, "Role Is Reqiured . . . "],
  },
  picture: String,
  _id: {
    type: String,
    required: [true, "User ID Is Required . . . "],
  },
});

const User = mongoose.model("User", userSchema);

export default User;
