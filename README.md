# Saksham Project

## Backend
The backend is a FastAPI application.
- **Run**: Double click `run_server.bat` or run `python run.py`.
- **API**: http://localhost:8000
- **Documentation**: http://localhost:8000/docs

## Frontend
The frontend is a Vite React application with Tailwind CSS.
- **Setup**: `cd frontend` then `npm install` (Dependencies are already installed).
- **Run**: `cd frontend` then `npm run dev`.
- **Access**: http://localhost:5173

The frontend is configured to proxy API requests to the backend via `vite.config.ts`.
The Landing Page (`App.tsx`) connects all the provided sections (`Hero`, `Problem`, `Solution`, `Technology`, `Login`).
Login Portal buttons will verify backend connection when clicked.
