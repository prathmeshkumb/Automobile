# Backend Setup & Spare Parts API TODO

## Backend Server
- [x] Fixed `node server.js` (wrapper + ESM migration).
- [x] ESM consistency across auth/vehicle routes/models.
- [x] MongoDB connected.
- [x] Favicon PNG.

## Spare Parts API (pending)
1. Install multer [running]
2. Create SparePart model
3. Create sparePartController (CRUD + multer upload)
4. Create sparePartRoutes (protected)
5. Mount routes in server.js
6. Test POST /api/spareparts (add button)

## Run
- Backend: `cd backend && node server.js`
- Frontend: `npm run dev`

