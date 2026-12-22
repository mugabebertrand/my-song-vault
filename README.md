# Song Vault

A full-stack web app that helps musicians organize their songs for rehearsal: title, artist, key, chords, lyrics, and a YouTube reference, grouped into playlists. Each user signs in and sees only their own songs.

I built it as a musician (Associate of Arts in Music) to solve a real problem: keeping songs, chords, and lyrics in one place before choir and band rehearsals.

## Features

- **Accounts:** register and sign in; passwords are hashed with bcrypt, and sessions use JSON Web Tokens (JWT)
- **Private library:** every request is checked by authentication middleware, so users can only read and change their own songs and playlists
- **Songs:** add, search, and delete songs; store the key, chords, and lyrics; open the YouTube reference
- **Favorites:** mark songs with a heart and see them on the Favorites page
- **Playlists:** create playlists for a rehearsal or service, add songs, and remove them

## Tech stack

| Part | Tools |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS, React Router |
| Backend | Node.js, Express.js, REST API |
| Database | MongoDB with Mongoose |
| Security | bcrypt password hashing, JWT authentication middleware, server-side field filtering |
| Hosting | Backend on Render |

## API

All song and playlist routes require an `Authorization: Bearer <token>` header.

| Method | Route | What it does |
| --- | --- | --- |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Sign in and receive a token |
| GET | `/api/songs` | List my songs |
| POST | `/api/songs` | Add a song |
| PUT | `/api/songs/:id` | Edit a song |
| PATCH | `/api/songs/:id/favorite` | Mark or unmark a favorite |
| DELETE | `/api/songs/:id` | Delete a song |
| GET | `/api/playlists` | List my playlists |
| POST | `/api/playlists` | Create a playlist |
| GET | `/api/playlists/:id` | Open a playlist |
| POST | `/api/playlists/:id/songs` | Add a song to a playlist |
| DELETE | `/api/playlists/:id/songs/:songId` | Remove a song from a playlist |
| DELETE | `/api/playlists/:id` | Delete a playlist |

## Run it locally

You need Node.js and a MongoDB connection string (for example, a free MongoDB Atlas cluster).

**1. Start the server**

```bash
cd server
npm install
```

Create `server/.env`:

```
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=any-long-random-text
```

Then run:

```bash
npm run dev
```

**2. Start the frontend**

```bash
cd my-song-vault
npm install
cp .env.example .env
npm run dev
```

The frontend reads the server address from `VITE_API_URL`. Without a `.env` file, it uses the deployed server on Render.

> The Render free plan sleeps when idle, so the first request can take up to a minute.

## Project structure

```
my-song-vault/   React frontend (pages, components, api.js)
server/          Express API (routes, models, auth middleware)
```

## What I learned

- Designing a REST API and protecting every route with authentication middleware
- Keeping each user's data private on the server, not just in the interface
- Finding bugs by comparing what the frontend calls with what the server provides (a missing favorite route and a page still pointing at localhost)
- Keeping configuration such as the server address in one place

## Author

Jean J. Bertrand Mugabe · [Portfolio](https://jean-portofolio.web.app) · [GitHub](https://github.com/mugabebertrand)
