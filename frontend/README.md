# AppointEase – Frontend

This folder contains the React frontend of **AppointEase**, a full-stack Appointment Booking System.

The frontend provides an interactive dashboard that communicates with the Spring Boot backend through REST APIs.

## Features

- Dashboard with appointment statistics.
- Appointment booking form.
- View all appointments in a table.
- Create and update appointments.
- Cancel appointments.
- Search appointments by customer name, email, or reason.
- Filter appointments by booking status.
- Display success and error messages.
- Responsive user interface.

## Technology Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite

## Project Structure

```text
frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── AppointmentForm.jsx
│   │   ├── AppointmentTable.jsx
│   │   ├── Customer.jsx
│   │   ├── Header.jsx
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatsCard.jsx
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Spring Boot backend running locally

### 1. Navigate to the frontend directory

From the project root:

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will display the local development URL in the terminal. By default, it is:

`http://localhost:5173`

### 4. Build for production

```bash
npm run build
```

## Backend Integration

The React frontend communicates with the Spring Boot backend using REST APIs.

**Backend base URL:**

`http://localhost:8080/api/appointments`

Make sure the backend and PostgreSQL database are running before using the appointment management features.

## Related Project

For the complete project documentation, backend setup, database configuration, and REST API details, see the [main project README](../README.md).

## Author

**Shama Parween**

- [GitHub](https://github.com/shamaparween6204-blip)
- [LinkedIn](https://www.linkedin.com/in/shama-parween-42357729a/)