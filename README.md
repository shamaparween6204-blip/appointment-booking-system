# AppointEase – Appointment Booking System

AppointEase is a full-stack appointment booking application built using Spring Boot, React, and PostgreSQL. It allows users to create, view, update, search, filter, and cancel appointments through a simple dashboard.

The project demonstrates REST API development, database integration, input validation, exception handling, and frontend-backend communication.

## Features

- Create new appointments.
- View all appointments in a dashboard.
- Update existing appointment details.
- Cancel appointments without permanently deleting their records.
- Search appointments by customer name, email, or reason.
- Filter appointments by booking status.
- View appointment statistics: total, booked, and cancelled.
- Validate user input on the backend.
- Prevent duplicate active appointment slots.
- Display success and error messages.

## Technology Stack

**Backend**
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- Jakarta Bean Validation
- Maven

**Frontend**
- React
- JavaScript
- HTML
- CSS
- Vite

**Database**
- PostgreSQL

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## Project Structure

```text
appointment-booking/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── AppointmentForm.jsx
│   │   │   ├── AppointmentTable.jsx
│   │   │   ├── Customer.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── StatsCard.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── src/
│   ├── main/
│   │   ├── java/com/appointment/booking/
│   │   │   ├── config/
│   │   │   │   └── CorsConfig.java
│   │   │   ├── controller/
│   │   │   │   └── AppointmentController.java
│   │   │   ├── entity/
│   │   │   │   └── Appointment.java
│   │   │   ├── exception/
│   │   │   │   └── GlobalExceptionHandler.java
│   │   │   ├── repository/
│   │   │   │   └── AppointmentRepository.java
│   │   │   ├── service/
│   │   │   │   └── AppointmentService.java
│   │   │   └── AppointmentBookingApplication.java
│   │   └── resources/
│   │       ├── application.properties
│   │       └── application-local.properties
│   │
│   └── test/
│       └── java/com/appointment/booking/
│           └── AppointmentBookingApplicationTests.java
│
├── mvnw
├── mvnw.cmd
├── pom.xml
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Java Development Kit (JDK)
- PostgreSQL
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/shamaparween6204-blip/appointment-booking-system.git
```

Navigate into the project:

```bash
cd appointment-booking-system/appointment-booking
```

### 2. Configure PostgreSQL

Create a PostgreSQL database:

```sql
CREATE DATABASE appointment_db;
```

Configure your database connection in `src/main/resources/application-local.properties`.

Set your PostgreSQL URL, username, and password. Keep your actual database credentials private and do not commit them to GitHub.

### 3. Run the Spring Boot backend

From the project root, execute:

**Windows PowerShell:**

```powershell
.\mvnw.cmd spring-boot:run "-Dspring-boot.run.profiles=local"
```

The backend will start at:

`http://localhost:8080`

### 4. Run the React frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at the local URL displayed by Vite, usually:

`http://localhost:5173`

## REST API Endpoints

Base URL: `http://localhost:8080/api/appointments`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/appointments` | Create an appointment |
| GET | `/api/appointments` | Retrieve all appointments |
| GET | `/api/appointments/{id}` | Retrieve an appointment by ID |
| PUT | `/api/appointments/{id}` | Update an appointment |
| DELETE | `/api/appointments/{id}` | Cancel an appointment |

### Appointment Fields

| Field | Description |
|---|---|
| id | Automatically generated appointment ID |
| customerName | Customer's name |
| email | Customer's email address |
| appointmentDate | Appointment date |
| appointmentTime | Appointment time |
| reason | Reason for the appointment |
| status | BOOKED or CANCELLED |

## Validation and Exception Handling

The backend uses Jakarta Bean Validation to validate appointment data.

- Customer name, email, appointment date, appointment time, reason, and status are required.
- Email addresses must follow a valid email format.
- Appointment dates cannot be in the past.
- Status must be either `BOOKED` or `CANCELLED`.

A global exception handler provides consistent error responses:

| HTTP Status | Description |
|---|---|
| 400 Bad Request | Invalid appointment data |
| 404 Not Found | Appointment does not exist |
| 409 Conflict | Appointment slot is no longer available |

The application also prevents duplicate active appointment slots. Cancelled appointments remain stored in the database with their status changed to `CANCELLED`.

## Application Architecture

The backend follows a layered architecture:

- **Controller:** Handles incoming HTTP requests and API responses.
- **Service:** Contains appointment-related business logic.
- **Repository:** Handles database operations using Spring Data JPA.
- **Entity:** Represents appointment data stored in PostgreSQL.

The React frontend communicates with the Spring Boot backend through REST APIs.

## Future Enhancements

- User authentication and role-based access.
- Email notifications and appointment reminders.
- Calendar-based appointment scheduling.
- Admin and customer dashboards.

## Author

**Shama Parween**

- [GitHub](https://github.com/shamaparween6204-blip)
- [LinkedIn](https://www.linkedin.com/in/shama-parween-42357729a/)