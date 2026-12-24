
function AppointmentForm({
  customerName,
  setCustomerName,
  email,
  setEmail,
  appointmentDate,
  setAppointmentDate,
  appointmentTime,
  setAppointmentTime,
  reason,
  setReason,
  editingId,
  onSubmit,
  onReset
}) {
  const today = new Date().toLocaleDateString('en-CA')

  return (
    <section className="content-card">
      <div className="card-heading">
        <div>
          <span className="section-kicker">BOOKING DETAILS</span>
          <h3>
            {editingId ? 'Update appointment' : 'Create a new appointment'}
          </h3>
          <p>Enter the customer details and preferred schedule.</p>
        </div>
      </div>

      <form onSubmit={onSubmit}>
        <div className="form-grid">

          <div className="form-group">
            <label>Customer name</label>
            <input
              type="text"
              placeholder="e.g. Rahul Sharma"
              value={customerName}
              onChange={e => setCustomerName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment date</label>
            <input
              type="date"
              min={today}
              value={appointmentDate}
              onChange={e => setAppointmentDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment time (AM/PM)</label>
            <input
              type="time"
              value={appointmentTime}
              onChange={e => setAppointmentTime(e.target.value)}
              required
            />
            <small>
              Please check AM or PM carefully before booking.
            </small>
          </div>

          <div className="form-group full-width">
            <label>Reason for appointment</label>
            <textarea
              placeholder="Briefly describe the purpose of the appointment..."
              value={reason}
              onChange={e => setReason(e.target.value)}
              required
            />
          </div>

        </div>

        <div className="form-footer">
          <button
            type="button"
            className="btn-secondary"
            onClick={onReset}
          >
            Clear form
          </button>

          <button type="submit" className="btn-primary">
            {editingId
              ? 'Update appointment →'
              : 'Confirm booking →'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default AppointmentForm
