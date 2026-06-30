# NDI Registration System

Full-stack web app
- Frontend: HTML + Bootstrap + jQuery (5+ usages) + Ajax + JSON
- Backend: Node.js (Express) + MongoDB (Mongoose)
- REST API endpoints per the brief

## Quick Start
1. Install dependencies
```bash
npm install
```
2. Configure environment
```bash
cp .env.example .env
# Edit .env if needed (MONGODB_URI / PORT)
```
3. Run MongoDB locally or use MongoDB Atlas.

4. Start the server
```bash
npm run dev
# or
npm start
```

5. Open http://localhost:3000


## REST Endpoints
- POST   /api/citizens
- GET    /api/citizens
- GET    /api/citizens/by-ndi/:ndi
- GET    /api/citizens/by-firstname/:name
- GET    /api/citizens/by-lastname/:name
- GET    /api/citizens/by-dob/:dob
- GET    /api/citizens/by-email/:email
- GET    /api/citizens/by-phone/:phone
- GET    /api/citizens/by-occupation/:occ
- PUT    /api/citizens/update-ndi/:oldNdi   (body: { newNdi })
- PUT    /api/citizens/update-by-firstname/:firstName (body: fields to update)
- DELETE /api/citizens/by-ndi/:ndi

## Data Model (Citizen)
```
{
  "NDI_ID": Number,
  "FirstName": String,
  "LastName": String,
  "DoB": "DD-MM-YYYY",
  "Email": String,
  "Phone": String,
  "Occupation": [String],
  "Nationality": String,
  "Blood_Group": "A+|A-|B+|B-|AB+|AB-|O+|O-|Unknown"
}
```

## Notes
- DoB stored as string to match the brief.
- Basic validations included.
- Public UI supports insert, list, search, update (by first name & NDI), delete.
```

