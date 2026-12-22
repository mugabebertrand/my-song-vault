const express = require('express');
const router = express.Router();
const Song = require('../models/Song');
const auth = require('../middleware/auth');

// Get all songs for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const songs = await Song.find({ user: req.user.id });
    res.json(songs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Only these fields can be set by the client.
const SONG_FIELDS = ['title', 'artist', 'performer', 'youtubeUrl', 'songKey', 'chords', 'lyrics'];

function pickSongFields(body) {
  const data = {};
  for (const field of SONG_FIELDS) {
    if (typeof body[field] === 'string') data[field] = body[field].trim();
  }
  return data;
}

// Add a new song
router.post('/', auth, async (req, res) => {
  try {
    const data = pickSongFields(req.body);
    if (!data.title || !data.artist) {
      return res.status(400).json({ message: 'Title and artist are required' });
    }
    const song = new Song({ ...data, user: req.user.id });
    await song.save();
    res.status(201).json(song);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update a song (only the owner can edit it)
router.put('/:id', auth, async (req, res) => {
  try {
    const song = await Song.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      pickSongFields(req.body),
      { new: true, runValidators: true }
    );
    if (!song) return res.status(404).json({ message: 'Song not found' });
    res.json(song);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Mark or unmark a song as a favorite
router.patch('/:id/favorite', auth, async (req, res) => {
  try {
    const song = await Song.findOne({ _id: req.params.id, user: req.user.id });
    if (!song) return res.status(404).json({ message: 'Song not found' });
    song.isFavorite = !song.isFavorite;
    await song.save();
    res.json(song);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a song
router.delete('/:id', auth, async (req, res) => {
  try {
    await Song.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ message: 'Song deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;