const mongoose = require("mongoose");

const songSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    performer: { type: String },
    youtubeUrl: { type: String },
    // Musician details for rehearsal
    songKey: { type: String, maxlength: 20 },
    chords: { type: String, maxlength: 5000 },
    lyrics: { type: String, maxlength: 20000 },
    isFavorite: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Song", songSchema);