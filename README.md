# Lead Management CRM

A full-stack Lead Management CRM application built with React.js, Node.js, Express, and MongoDB.

## Features
- User Authentication (JWT)
- Lead Management (CRUD operations)
- Dashboard with lead statistics and charts
- Pagination, Searching, and Filtering for leads
- Modern and responsive UI using Material UI

## Technology Stack
- **Frontend**: React.js (Vite), Material UI, Recharts, React Router, Axios
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JSON Web Tokens

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local instance or Atlas connection string)

### 1. Backend Setup
1. Open a terminal and navigate to the `backend` directory.
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   - Ensure you have a `.env` file in the `backend` directory.
   - Example `.env` file:
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/lead_management
     JWT_SECRET=supersecretjwtkey_for_assignment_only
     ```
   - *Note: If you are using MongoDB Atlas, replace the `MONGO_URI` with your connection string.*
4. Start the server:
   ```bash
   npm run start
   ```
   *(Or `node server.js`)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory.
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173`.

### Usage
- Register a new account on the login page.
- Once logged in, you can view the dashboard.
- Go to the "Leads" tab to add, edit, delete, or search for leads.

## Assignment Details
- **Submission**: GitHub Repository & Live Demo Link (to be configured).
- **Time spent**: ~3 hours for building the comprehensive full-stack setup.
