
import { useState, useEffect } from 'react'
import AppointmentForm from './components/AppointmentForm'
import AppointmentTable from './components/AppointmentTable'
import './App.css'

// API configuration for local development and deployment.
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const API_APPOINTMENTS_URL = `${API_BASE_URL}/api/appointments`

// Extract a readable error message from Spring Boot.
async function getErrorMessage(response, fallback) {
  const responseText = await response.text()

  if (!responseText) {
    return fallback
  }

  try {
    const data = JSON.parse(responseText)

    return (
      data.message ||
      data.error ||
      fallback
    )
  } catch {
    return responseText || fallback
  }
}

function App() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Form states
  const [customerName, setCustomerName] = useState('')
  const [email, setEmail] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [reason, setReason] = useState('')

  // Other states
  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('ALL')

  // Success and error messages
  const [formMessage, setFormMessage] = useState({
    type: '',
    text: '',
  })

  // Automatically remove messages after 5 seconds.
  useEffect(() => {
    if (!formMessage.text) return

    const timer = setTimeout(() => {
      setFormMessage({
        type: '',
        text: '',
      })
    }, 5000)

    return () => clearTimeout(timer)
  }, [formMessage])

  // Fetch appointments when the page loads.
  useEffect(() => {
    async function fetchAppointments() {
      try {
        const response = await fetch(API_APPOINTMENTS_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch appointments')
        }

        const data = await response.json()
        setAppointments(data)
      } catch (error) {
        setError(error.message)
      } finally {
        setLoading(false)
      }
    }

    fetchAppointments()
  }, [])

  // Dashboard statistics
  const bookedCount = appointments.filter(
    (appointment) => appointment.status === 'BOOKED'
  ).length

  const cancelledCount = appointments.filter(
    (appointment) => appointment.status === 'CANCELLED'
  ).length

  // Scroll to booking form.
  function scrollToBooking() {
    document.getElementById('booking-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  // Reset form.
  function resetForm() {
    setCustomerName('')
    setEmail('')
    setAppointmentDate('')
    setAppointmentTime('')
    setReason('')
    setEditingId(null)
  }

  // Submit new appointment or update an existing one.
  async function handleSubmit(event) {
    event.preventDefault()

    const appointmentData = {
      customerName,
      email,
      appointmentDate,
      appointmentTime,
      reason,
      status: 'BOOKED',
    }

    try {
      // UPDATE APPOINTMENT
      if (editingId !== null) {
        const response = await fetch(
          `${API_APPOINTMENTS_URL}/${editingId}`,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(appointmentData),
          }
        )

        if (!response.ok) {
          throw new Error(
            await getErrorMessage(
              response,
              'Failed to update appointment'
            )
          )
        }

        const updatedAppointment = await response.json()

        setAppointments((previous) =>
          previous.map((appointment) =>
            appointment.id === editingId
              ? updatedAppointment
              : appointment
          )
        )

        resetForm()

        setFormMessage({
          type: 'success',
          text: 'Appointment updated successfully!',
        })

        return
      }

      // CREATE NEW APPOINTMENT
      const response = await fetch(
        API_APPOINTMENTS_URL,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(appointmentData),
        }
      )

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(
            response,
            'Failed to create appointment'
          )
        )
      }

      const savedAppointment = await response.json()

      setAppointments((previous) => [
        ...previous,
        savedAppointment,
      ])

      resetForm()

      setFormMessage({
        type: 'success',
        text: 'Appointment created successfully!',
      })

    } catch (error) {
      setFormMessage({
        type: 'error',
        text: error.message,
      })
    }
  }

  // Load appointment details into the form.
  function handleEdit(appointment) {
    setCustomerName(appointment.customerName)
    setEmail(appointment.email)
    setAppointmentDate(appointment.appointmentDate)
    setAppointmentTime(appointment.appointmentTime)
    setReason(appointment.reason)
    setEditingId(appointment.id)

    scrollToBooking()
  }

  // Cancel appointment.
  async function handleCancel(id) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this appointment?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(
        `${API_APPOINTMENTS_URL}/${id}`,
        {
          method: 'DELETE',
        }
      )

      if (!response.ok) {
        throw new Error(
          await getErrorMessage(
            response,
            'Failed to cancel appointment'
          )
        )
      }

      const cancelledAppointment = await response.json()

      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment.id === id
            ? cancelledAppointment
            : appointment
        )
      )

      setFormMessage({
        type: 'success',
        text: 'Appointment cancelled successfully!',
      })

    } catch (error) {
      setFormMessage({
        type: 'error',
        text: error.message,
      })
    }
  }

  return (
    <div className="app-container">

      {/* HEADER */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>
            Appoint<span className="brand-highlight">Ease</span>
          </span>
        </div>

        <button
          className="topbar-button"
          onClick={scrollToBooking}
        >
          <span>+</span> New Appointment
        </button>
      </header>

      <main className="main-content">

        {/* WELCOME SECTION */}
        <section className="welcome-section">
          <div>
            <p className="welcome-label">
              APPOINTMENT MANAGEMENT
            </p>

            <h1>Manage your appointments.</h1>

            <p className="welcome-description">
              Keep track of bookings, manage schedules and stay
              organised with everything in one place.
            </p>
          </div>
        </section>

        {/* DASHBOARD STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Appointments</span>
              <div className="stat-icon purple">▦</div>
            </div>

            <h2>{appointments.length}</h2>
            <p>All appointments created</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Booked</span>
              <div className="stat-icon green">✓</div>
            </div>

            <h2>{bookedCount}</h2>
            <p>Currently active bookings</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Cancelled</span>
              <div className="stat-icon red">×</div>
            </div>

            <h2>{cancelledCount}</h2>
            <p>Cancelled appointments</p>
          </div>

        </section>

        {/* BOOKING FORM */}
        <section
          id="booking-section"
          className="page-section"
        >

          {/* SUCCESS / ERROR MESSAGE */}
          {formMessage.text && (
            <div
              className={`form-message ${formMessage.type}`}
              role="status"
              aria-live="polite"
            >
              <span className="message-icon">
                {formMessage.type === 'success' ? '✓' : '⚠'}
              </span>

              <span>{formMessage.text}</span>
            </div>
          )}

          <AppointmentForm
            customerName={customerName}
            setCustomerName={setCustomerName}
            email={email}
            setEmail={setEmail}
            appointmentDate={appointmentDate}
            setAppointmentDate={setAppointmentDate}
            appointmentTime={appointmentTime}
            setAppointmentTime={setAppointmentTime}
            reason={reason}
            setReason={setReason}
            editingId={editingId}
            onSubmit={handleSubmit}
            onReset={resetForm}
          />

        </section>

        {/* APPOINTMENT TABLE */}
        <section className="page-section appointments-section">

          {loading && (
            <p>Loading appointments...</p>
          )}

          {error && (
            <p style={{ color: 'red' }}>{error}</p>
          )}

          {!loading && !error && (
            <AppointmentTable
              appointments={appointments}
              search={search}
              setSearch={setSearch}
              activeFilter={activeFilter}
              setActiveFilter={setActiveFilter}
              onEdit={handleEdit}
              onCancel={handleCancel}
            />
          )}

        </section>

        {/* FOOTER */}
        <footer className="footer">
          <p>
            AppointEase · Appointment Management System
          </p>
        </footer>

      </main>
    </div>
  )
}

export default App
