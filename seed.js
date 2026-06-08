import db from './db/client.js';
import { createTrack } from './db/queries/tracks.js'; 
import { createPlaylist, createPlaylistTrack } from './db/queries/playlists.js';

async function seed() {
  await db.connect ();

  const tracks = [];
     for (let i=0; i < 20; i++) {
    const track = await createTrack ('Track' + i, 180000);
    tracks.push(track);
  } const playlists = []; 
    for (let j=0; j < 10; j++) {
    const playlist = await createPlaylist ('Playlist' + j, 'Description');
    playlists.push(playlist);
  } const playlists_tracks = [];
    for (let k=0; k < 15; k++) {
    const playlist_track = await createPlaylistTrack (playlists[k % 10].id, tracks[k].id);
    playlists_tracks.push(playlist_track);
  }
 await db.end();
 console.log("🌱 Database seeded.")
}
 seed();

