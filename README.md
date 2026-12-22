# Pet Shelter

A full stack MERN app to manage the pets in an animal shelter: add, edit, delete, adopt and filter pets, with live counters.

## Live links
- Website: https://pet-shelter-web-nine.vercel.app
- API: https://pet-shelter-ten.vercel.app/api/pets
- GitHub: https://github.com/smd232/pet-shelter

## Built with
React (Vite), Node.js, Express, MongoDB Atlas, Vercel

## How to run

### Server
1. `cd server`
2. `npm install`
3. Create a `.env` file (see `.env.example`)
4. `node seed.js` (adds 4 sample pets and clears existing ones)
5. `node server.js`

### Client
1. `cd client`
2. `npm install`
3. Create a `.env` file with `VITE_API_URL=http://localhost:5000`
4. `npm run dev`