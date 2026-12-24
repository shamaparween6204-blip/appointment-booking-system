
import { useState } from 'react'
import AppointmentForm from './components/AppointmentForm'
import AppointmentTable from './components/AppointmentTable'
import './App.css'

function App() {
  const [appointments, setAppointments] = useState([])

  const [customerName, setCustomerName] = useState('')
  const [email, setEmail] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [reason, setReason] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('ALL')

  const bookedCount = appointments.filter(
    (appointment) => appointment.status === 'BOOKED'
  ).length

  const cancelledCount = appointments.filter(
    (appointment) => appointment.status === 'CANCELLED'
  ).length

  function scrollToBooking() {
    document.getElementById('booking-section')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function resetForm() {
    setCustomerName('')
    setEmail('')
    setAppointmentDate('')
    setAppointmentTime('')
    setReason('')
    setEditingId(null)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const appointmentData = {
      customerName,
      email,
      appointmentDate,
      appointmentTime,
      reason,
      status: 'BOOKED',
    }

    if (editingId !== null) {
      setAppointments((previous) =>
        previous.map((appointment) =>
          appointment.id === editingId
            ? { ...appointment, ...appointmentData }
            : appointment
        )
      )
    } else {
      setAppointments((previous) => [
        ...previous,
        {
          id: Date.now(),
          ...appointmentData,
        },
      ])
    }

    resetForm()
  }

  function handleEdit(appointment) {
    setCustomerName(appointment.customerName)
    setEmail(appointment.email)
    setAppointmentDate(appointment.appointmentDate)
    setAppointmentTime(appointment.appointmentTime)
    setReason(appointment.reason)
    setEditingId(appointment.id)

    scrollToBooking()
  }

  function handleCancel(id) {
    setAppointments((previous) =>
      previous.map((appointment) =>
        appointment.id === id
          ? { ...appointment, status: 'CANCELLED' }
          : appointment
      )
    )
  }

  return (
    <div className="app-container">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">A</div>
          <span>Appoint<span className="brand-highlight">Ease</span></span>
        </div>

        <button className="topbar-button" onClick={scrollToBooking}>
          <span>+</span> New Appointment
        </button>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <p className="welcome-label">APPOINTMENT MANAGEMENT</p>
            <h1>Manage your appointments.</h1>
            <p className="welcome-description">
              Keep track of bookings, manage schedules and stay organised
              with everything in one place.
            </p>
          </div>
        </section>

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

        <section id="booking-section" className="page-section">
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

        <section className="page-section appointments-section">
          <AppointmentTable
            appointments={appointments}
            search={search}
            setSearch={setSearch}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            onEdit={handleEdit}
            onCancel={handleCancel}
          />
        </section>

        <footer className="footer">
          <p>AppointEase · Appointment Management System</p>
        </footer>
      </main>
    </div>
  )
}

export default App
