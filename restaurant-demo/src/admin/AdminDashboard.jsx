
import { useEffect, useMemo, useState } from "react";
import "./AdminDashboard.css";

const API_URL = "https://nextgen-web-studio.onrender.com/api";

const STATUSES = ["PENDING", "CONFIRMED", "REJECTED", "COMPLETED"];

function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const currentPath = window.location.pathname;
  const activePage = currentPath.endsWith("/reservations")
    ? "reservations"
    : "dashboard";

  const today = new Date().toLocaleDateString("en-CA");

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await fetch(`${API_URL}/reservations`, {
          method: "GET",
          credentials: "include",
        });

        if (response.status === 401 || response.status === 403) {
          window.location.href = "/admin";
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load reservations.");
        }

        const data = await response.json();
        setReservations(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || "Unable to connect to the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const todayReservations = reservations.filter(
    (item) => item.reservationDate === today
  );

  const pendingReservations = reservations.filter(
    (item) => (item.status || "PENDING") === "PENDING"
  );

  const confirmedReservations = reservations.filter(
    (item) => item.status === "CONFIRMED"
  );

  const totalGuests = reservations.reduce(
    (total, item) => total + Number(item.guests || 0),
    0
  );

  const filteredReservations = useMemo(() => {
    return reservations.filter((reservation) => {
      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        (reservation.customerName || "").toLowerCase().includes(search) ||
        (reservation.customerEmail || "").toLowerCase().includes(search) ||
        (reservation.customerPhone || "").toLowerCase().includes(search);

      const matchesDate =
        !selectedDate || reservation.reservationDate === selectedDate;

      const matchesStatus =
        selectedStatus === "ALL" ||
        (reservation.status || "PENDING") === selectedStatus;

      return matchesSearch && matchesDate && matchesStatus;
    });
  }, [reservations, searchTerm, selectedDate, selectedStatus]);

  const handleStatusChange = async (reservationId, newStatus) => {
    setUpdatingId(reservationId);
    setError("");

    try {
      const response = await fetch(
        `${API_URL}/reservations/${reservationId}/status`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      if (response.status === 401 || response.status === 403) {
        window.location.href = "/admin";
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to update reservation status.");
      }

      const updatedReservation = await response.json();

      setReservations((previous) =>
        previous.map((reservation) =>
          reservation.id === reservationId
            ? updatedReservation
            : reservation
        )
      );
    } catch (err) {
      setError(err.message || "Status update failed.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/admin/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      window.location.href = "/admin";
    }
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedDate("");
    setSelectedStatus("ALL");
  };

  const formatDate = (date) => {
    if (!date) return "—";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (time) => {
    if (!time) return "—";

    const [hours, minutes] = time.split(":");
    const date = new Date();
    date.setHours(Number(hours), Number(minutes), 0, 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusClass = (status) => {
    return (status || "PENDING").toLowerCase();
  };

  const ReservationTable = ({ items }) => (
    <div className="table-wrapper">
      <table className="reservations-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Customer</th>
            <th>Contact</th>
            <th>Date & Time</th>
            <th>Guests</th>
            <th>Message</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {items.map((reservation) => {
            const status = reservation.status || "PENDING";

            return (
              <tr key={reservation.id}>
                <td className="booking-id">#{reservation.id}</td>

                <td>
                  <strong className="customer-name">
                    {reservation.customerName}
                  </strong>
                </td>

                <td>
                  <div className="contact-details">
                    <span>{reservation.customerEmail}</span>
                    <span>{reservation.customerPhone}</span>
                  </div>
                </td>

                <td>
                  <div className="date-details">
                    <strong>{formatDate(reservation.reservationDate)}</strong>
                    <span>{formatTime(reservation.reservationTime)}</span>
                  </div>
                </td>

                <td>
                  <span className="guest-count">
                    {reservation.guests} Guests
                  </span>
                </td>

                <td className="message-cell">
                  {reservation.message || "No message"}
                </td>

                <td>
                  <div className="status-control">
                    <select
                      className={`status-select ${getStatusClass(status)}`}
                      value={status}
                      disabled={updatingId === reservation.id}
                      onChange={(event) =>
                        handleStatusChange(
                          reservation.id,
                          event.target.value
                        )
                      }
                      aria-label={`Status for reservation ${reservation.id}`}
                    >
                      {STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>

                    {updatingId === reservation.id && (
                      <small>Updating...</small>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-icon">UP</div>
          <div>
            <h2>THE URBAN PLATE</h2>
            <p>MANAGEMENT PORTAL</p>
          </div>
        </div>

        <div className="sidebar-label">WORKSPACE</div>

        <nav className="sidebar-navigation">
          <a
            href="/admin/dashboard"
            className={`sidebar-link ${
              activePage === "dashboard" ? "active" : ""
            }`}
          >
            <span className="nav-icon">⌂</span>
            <span>Overview</span>
          </a>

          <a
            href="/admin/dashboard/reservations"
            className={`sidebar-link ${
              activePage === "reservations" ? "active" : ""
            }`}
          >
            <span className="nav-icon">▤</span>
            <span>Reservations</span>
            <span className="nav-count">{reservations.length}</span>
          </a>
        </nav>

        <div className="sidebar-label secondary-label">QUICK ACCESS</div>

        <a href="/" className="sidebar-link">
          <span className="nav-icon">↗</span>
          <span>Visit Website</span>
        </a>

        <div className="sidebar-footer">
          <div className="admin-profile">
            <div className="profile-avatar">A</div>
            <div className="profile-details">
              <strong>Administrator</strong>
              <span>Restaurant Manager</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="logout-button"
          >
            <span>↪</span> Sign Out
          </button>

          <p className="powered-by">POWERED BY NEXTGEN WEB STUDIO</p>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div className="header-title">
            <span className="breadcrumb">
              ADMIN PANEL / {activePage.toUpperCase()}
            </span>

            <h1>
              {activePage === "dashboard"
                ? "Good to see you, Admin."
                : "Reservations"}
            </h1>

            <p>
              {activePage === "dashboard"
                ? "Here's what's happening at The Urban Plate today."
                : "View, search and manage all customer bookings."}
            </p>
          </div>

          <div className="header-right">
            <div className="live-indicator">
              <span></span> Management Portal
            </div>

            <div className="header-date">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
          </div>
        </header>

        {error && (
          <div className="error-message">
            <span>!</span> {error}
          </div>
        )}

        {activePage === "dashboard" ? (
          <>
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Reservations</span>
                  <span className="stat-icon">▤</span>
                </div>
                <h2>{loading ? "—" : reservations.length}</h2>
                <p>All recorded bookings</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Today's Reservations</span>
                  <span className="stat-icon">◷</span>
                </div>
                <h2>{loading ? "—" : todayReservations.length}</h2>
                <p>Bookings scheduled today</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Pending Requests</span>
                  <span className="stat-icon">◌</span>
                </div>
                <h2>{loading ? "—" : pendingReservations.length}</h2>
                <p>Awaiting your response</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Confirmed Bookings</span>
                  <span className="stat-icon">✓</span>
                </div>
                <h2>{loading ? "—" : confirmedReservations.length}</h2>
                <p>Successfully confirmed</p>
              </div>
            </section>

            <section className="dashboard-summary">
              <div className="summary-card guest-summary">
                <div>
                  <span className="summary-label">TOTAL GUESTS</span>
                  <h2>{loading ? "—" : totalGuests}</h2>
                  <p>Guests across all reservations</p>
                </div>
                <span className="summary-symbol">♙</span>
              </div>

              <div className="summary-card">
                <div>
                  <span className="summary-label">BOOKING OVERVIEW</span>
                  <div className="overview-statuses">
                    <span>
                      <i className="status-dot pending-dot"></i>
                      Pending <strong>{pendingReservations.length}</strong>
                    </span>
                    <span>
                      <i className="status-dot confirmed-dot"></i>
                      Confirmed <strong>{confirmedReservations.length}</strong>
                    </span>
                    <span>
                      <i className="status-dot rejected-dot"></i>
                      Rejected{" "}
                      <strong>
                        {reservations.filter((r) => r.status === "REJECTED").length}
                      </strong>
                    </span>
                  </div>
                </div>
              </div>
            </section>

            <section className="reservations-panel">
              <div className="panel-heading">
                <div>
                  <span className="section-eyebrow">LATEST ACTIVITY</span>
                  <h2>Recent Reservations</h2>
                  <p>Keep track of your latest customer bookings.</p>
                </div>

                <a
                  href="/admin/dashboard/reservations"
                  className="view-all-button"
                >
                  View All Reservations →
                </a>
              </div>

              {loading ? (
                <div className="empty-state">Loading reservations...</div>
              ) : reservations.length === 0 ? (
                <div className="empty-state">
                  <span>▤</span>
                  <h3>No reservations yet</h3>
                  <p>Customer bookings will appear here.</p>
                </div>
              ) : (
                <ReservationTable
                  items={[...reservations]
                    .sort((a, b) => b.id - a.id)
                    .slice(0, 5)}
                />
              )}
            </section>
          </>
        ) : (
          <section className="reservations-panel full-reservations-panel">
            <div className="panel-heading">
              <div>
                <span className="section-eyebrow">BOOKING MANAGEMENT</span>
                <h2>All Reservations</h2>
                <p>
                  {reservations.length} booking records in your system.
                </p>
              </div>
            </div>

            <div className="reservation-filters">
              <input
                type="search"
                placeholder="Search name, email or phone..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <input
                type="date"
                value={selectedDate}
                onChange={(event) => setSelectedDate(event.target.value)}
              />

              <select
                value={selectedStatus}
                onChange={(event) => setSelectedStatus(event.target.value)}
              >
                <option value="ALL">All Statuses</option>
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>

              <button type="button" onClick={clearFilters}>
                Clear Filters
              </button>
            </div>

            <div className="results-count">
              Showing <strong>{filteredReservations.length}</strong> of{" "}
              <strong>{reservations.length}</strong> reservations
            </div>

            {loading ? (
              <div className="empty-state">Loading reservations...</div>
            ) : filteredReservations.length === 0 ? (
              <div className="empty-state">
                <span>⌕</span>
                <h3>No matching reservations</h3>
                <p>Try changing your search or filters.</p>
                <button type="button" onClick={clearFilters}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <ReservationTable items={filteredReservations} />
            )}
          </section>
        )}

        <footer className="admin-footer">
          <span>© {new Date().getFullYear()} The Urban Plate</span>
          <span>Crafted by NextGen Web Studio</span>
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
