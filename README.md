# MediCare Plus

MediCare Plus is a modern healthcare clinic platform built with the MERN stack (MongoDB, Express, React, Node.js). It provides information about medical services, allows patients to book appointments, and serves as a digital presence for the clinic.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, React Router DOM, Axios, React Helmet Async.
- **Backend**: Node.js, Express.js, MongoDB (Mongoose).

## Project Structure

- `frontend/`: React application (UI).
- `backend/`: Express server (API).

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local or AtlasURI)

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - The `.env` file is pre-configured with `MONGO_URI=mongodb://localhost:27017/medicare_plus` and `PORT=5000`.
   - Update `MONGO_URI` if using a different database instance.
4. Start the server:
   ```bash
   npm start
   # or for development
   node server.js
   ```
   Server runs on `http://localhost:5000`.

### 2. Frontend Setup

1. Navigate to the frontend directory:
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
   Application runs on `http://localhost:5173`.

## Features

- **Responsive UI**: Medical-grade design using Tailwind CSS.
- **Animations**: Subtle, calm animations with Framer Motion.
- **Appointment Booking**: Enquiry form submitting to MongoDB.
- **Pages**: Home, About, Services, Technology, Enquiry, Contact, Login.

## Staff Login

- **Email**: `admin@medicare.com`
- **Password**: `admin123`

## API Endpoints

- `POST /api/enquiry`: Submit a new patient enquiry.
  - Body: `{ name, email, phone, service, message }`

## License

This project is for academic and portfolio purposes.
