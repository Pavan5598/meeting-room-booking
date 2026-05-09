import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    roomName: {
      type: String,
      required: true,
    },

    capacity: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Room =
  mongoose.models.Room ||
  mongoose.model("Room", roomSchema);

export default Room;