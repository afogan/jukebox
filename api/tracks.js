import express from "express";
const router = express.Router();


import {
  getTrack,
  getTracks,
} from "#db/queries/tracks";

router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

router.get("/:id", async (req, res) => {
   // 1. Get the id
    const { id } = req.params;
// 2. Check if valid FIRST (before hitting database)
    if (isNaN(id)) {
  return res.status(400).send('Id must be a number');
}
// 3. NOW fetch from database
const track = await getTrack(id);
  // 4. Check if it exists
if (!track) {
  return res.status(404).send('Track not found');
}
  // 5. Send it 
res.send(track);
});

export default router;

