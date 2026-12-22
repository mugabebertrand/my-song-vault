// One place for the server address.
// Locally, create a .env file with VITE_API_URL=http://localhost:5000
// Online, it falls back to the server deployed on Render.
export const API_URL =
  import.meta.env.VITE_API_URL || "https://my-song-vault.onrender.com";
