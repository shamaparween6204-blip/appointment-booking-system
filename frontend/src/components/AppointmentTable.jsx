
function AppointmentTable({
  appointments,
  search,
  setSearch,
  activeFilter,
  setActiveFilter,
  onEdit,
  onCancel,
}) {
  const filteredAppointments = appointments.filter((appointment) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      appointment.customerName.toLowerCase().includes(searchText) ||
      appointment.email.toLowerCase().includes(searchText) ||
      appointment.reason.toLowerCase().includes(searchText)

    const matchesFilter =
      activeFilter === 'ALL' || appointment.status === activeFilter

    return matchesSearch && matchesFilter
  })

  function formatDate(date) {
    if (!date) return '-'

    return new Date(`${date}T00:00:00`).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  function formatTime(time) {
    if (!time) return '-'

    const [hours, minutes] = time.split(':')
    const date = new Date()
    date.setHours(Number(hours), Number(minutes))

    return date.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    })
  }

  return (
    <section className="content-card">
      <div className="table-heading">
        <div>
          <p className="section-kicker">YOUR SCHEDULE</p>
          <h2>Appointments</h2>
        </div>

        <div className="table-search">
          <input
            type="text"
            placeholder="Search appointments..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="filter-buttons">
        {['ALL', 'BOOKED', 'CANCELLED'].map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${
              activeFilter === filter ? 'active' : ''
            }`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter === 'ALL'
              ? 'All'
              : filter === 'BOOKED'
              ? 'Booked'
              : 'Cancelled'}
          </button>
        ))}
      </div>

      <div className="table-scroll">
        <table className="appointment-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email Address</th>
              <th>Date</th>
              <th>Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredAppointments.length > 0 ? (
              filteredAppointments.map((appointment) => (
                <tr key={appointment.id}>
                  <td className="customer-cell">
                    {appointment.customerName}
                  </td>

                  <td className="email-cell">
                    {appointment.email}
                  </td>

                  <td className="date-cell">
                    {formatDate(appointment.appointmentDate)}
                  </td>

                  <td className="time-cell">
                    {formatTime(appointment.appointmentTime)}
                  </td>

                  <td>{appointment.reason}</td>

                  <td>
                    <span
                      className={`status-badge ${
                        appointment.status === 'BOOKED'
                          ? 'booked'
                          : 'cancelled'
                      }`}
                    >
                      <span className="status-dot"></span>
                      {appointment.status === 'BOOKED'
                        ? 'Booked'
                        : 'Cancelled'}
                    </span>
                  </td>

                  <td>
                    <div className="table-actions">
                      <button onClick={() => onEdit(appointment)}>
                        Edit
                      </button>

                      <button
                        onClick={() => onCancel(appointment.id)}
                        disabled={appointment.status === 'CANCELLED'}
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">
                  <div className="empty-state">
                    {appointments.length === 0
                      ? 'No appointments yet. Book your first appointment!'
                      : 'No matching appointments found.'}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default AppointmentTable
