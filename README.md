# Stock Trading Platform

## Setup

### Backend
1. Open `backend/.env` and update values as needed.
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Start the backend server:
   ```bash
   npm start
   ```

### Frontend
1. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
2. Build the frontend:
   ```bash
   npm run build
   ```
3. To run the frontend locally:
   ```bash
   npm run dev
   ```

## Notes
- Backend listens on port `4000` by default.
- Frontend dev server runs on port `5173` by default and proxies `/api` to the backend.
- In production, build the frontend and serve the static files from the backend; the frontend will call the backend API from the same origin.
