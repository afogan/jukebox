import express from "express";
const router = express.Router();

import {
  createPlaylist,
  createPlaylistTrack,
  getPlaylists,
  getPlaylist,
  getTracksinPlaylist,
} from "#db/queries/playlists";

import { getTrack } from "#db/queries/tracks";

router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body required.");
  const { name, description } = req.body;
  if (!name || !description) {
    return res.status(400).send("Missing required fields: name, description");
  }
  const playlist = await createPlaylist(name, description);
  res.status(201).send(playlist);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  if (isNaN(id)) {
    return res.status(400).send("Id must be a number");
  }
  const playlist = await getPlaylist(id);
  if (!playlist) {
    return res.status(404).send("Playlist not found");
  }
  res.send(playlist);
});

router.get("/:id/tracks", async (req, res) => {
  const { id } = req.params;
  if (isNaN(id)) {
    return res.status(400).send("Id must be a number");
  }
  const playlist = await getPlaylist(id);
  if (!playlist) {
    return res.status(404).send("Playlist not found");
  }
  const tracks = await getTracksinPlaylist(id);
  res.send(tracks);
});

router.post("/:id/tracks", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body required.");
  
  const { id } = req.params;
  if (isNaN(id)) {
    return res.status(400).send("Id must be a number");
  }

  const { trackId } = req.body;
  if (!trackId) {
    return res.status(400).send("Missing required fields: trackId");
  }
  if (isNaN(trackId)) {
    return res.status(400).send("trackId must be a number");
  }

  const playlist = await getPlaylist(id);
  if (!playlist) {
    return res.status(404).send("Playlist not found");
  }

  const track = await getTrack(trackId);
  if (!track) {
    return res.status(400).send("Track not found");
  }

  try {
    const playlistTrack = await createPlaylistTrack(id, trackId);
    res.status(201).send(playlistTrack);
  } catch (err) {
    res.status(400).send("Track already in playlist");
  }
});

export default router;