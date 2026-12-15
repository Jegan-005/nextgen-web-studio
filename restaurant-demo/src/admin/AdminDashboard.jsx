
import { useEffect, useMemo, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [reservations, setReservations] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const statuses = ["PENDING", "CONFIRMED", "REJECTED", "COMPLETED"];

  useEffect(() => {
    const fetchReservations = async () => {
      try {
        const response = await fetch(
          "http://localhost:8080/api/reservations",
          {
            method: "GET",
            credentials: "include",
          }
        );

        if (response.status === 401 || response.status === 403) {
          window.location.href = "/admin";
          return;
        }

        if (!response.ok) {
          throw new Error("Unable to load reservations.");
        }

        const data = await response.json();
        setReservations(data);
      } catch (err) {
        setError(err.message || "Unable to connect to the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, []);

  const today = new Date().toLocaleDateString("en-CA");

  const todayReservations = reservations.filter(
    (reservation) => reservation.reservationDate === today
  );

  const totalGuests = reservations.reduce(
    (total, reservation) => total + Number(reservation.guests || 0),
    0
  );

  const filteredReservations = useMemo(() => {
    return reservations.filter((reservation) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (reservation.customerName || "").toLowerCase().includes(search) ||
        (reservation.customerEmail || "").toLowerCase().includes(search) ||
        (reservation.customerPhone || "").toLowerCase().includes(search);

      const matchesDate =
        !selectedDate || reservation.reservationDate === selectedDate;

      return matchesSearch && matchesDate;
    });
  }, [reservations, searchTerm, selectedDate]);

  const handleStatusChange = async (reservationId, newStatus) => {
    setUpdatingId(reservationId);
    setError("");

    try {
      const response = await fetch(
        `http://localhost:8080/api/reservations/${reservationId}/status`,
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

      setReservations((previousReservations) =>
        previousReservations.map((reservation) =>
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
      await fetch("http://localhost:8080/api/admin/logout", {
        method: "POST",
        credentials: "include",
      });
    } finally {
      window.location.href = "/admin";
    }
  };

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>THE URBAN PLATE</h2>
          <p>ADMIN PANEL</p>
        </div>

        <div className="sidebar-label">MENU</div>

        <a href="/admin/dashboard" className="sidebar-link active">
          <span>▦</span> Dashboard
        </a>

        <a href="/admin/dashboard" className="sidebar-link">
          <span>▤</span> Reservations
        </a>

        <a href="/" className="sidebar-link back-to-website">
          <span>←</span> Back to Website
        </a>

        <div className="sidebar-footer">
          <p>NextGen Web Studio</p>
          <button onClick={handleLogout} className="sidebar-link">
            <span>↪</span> Logout
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome to The Urban Plate management portal.</p>
          </div>
          <span>Administrator</span>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <p>Total Reservations</p>
            <h2>{reservations.length}</h2>
          </div>

          <div className="stat-card">
            <p>Today's Reservations</p>
            <h2>{todayReservations.length}</h2>
          </div>

          <div className="stat-card">
            <p>Total Guests</p>
            <h2>{totalGuests}</h2>
          </div>
        </section>

        <section className="reservations-panel">
          <div className="panel-heading">
            <div>
              <h2>Reservation Details</h2>
              <p>Manage customer reservations and booking status.</p>
            </div>
          </div>

          <div className="reservation-filters">
            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <input
              type="date"
              value={selectedDate}
              onChange={(event) => setSelectedDate(event.target.value)}
            />

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedDate("");
              }}
            >
              Clear Filters
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}

          {loading ? (
            <p>Loading reservations...</p>
          ) : filteredReservations.length === 0 ? (
            <p>No reservations found.</p>
          ) : (
            <div className="table-wrapper">
              <table className="reservations-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Contact</th>
                    <th>Date & Time</th>
                    <th>Guests</th>
                    <th>Message</th>
                    <th>Status</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredReservations.map((reservation) => (
                    <tr key={reservation.id}>
                      <td>#{reservation.id}</td>
                      <td>{reservation.customerName}</td>
                      <td>
                        <div>{reservation.customerEmail}</div>
                        <div>{reservation.customerPhone}</div>
                      </td>
                      <td>
                        <div>{reservation.reservationDate}</div>
                        <div>{reservation.reservationTime}</div>
                      </td>
                      <td>{reservation.guests}</td>
                      <td>{reservation.message || "—"}</td>
                      <td>
                        <select
                          value={reservation.status || "PENDING"}
                          disabled={updatingId === reservation.id}
                          onChange={(event) =>
                            handleStatusChange(
                              reservation.id,
                              event.target.value
                            )
                          }
                          aria-label={`Status for reservation ${reservation.id}`}
                          style={{
                            padding: "9px 10px",
                            borderRadius: "6px",
                            border: "1px solid #d9d0c3",
                            background: "#fff",
                            color: "#342a20",
                            fontSize: "11px",
                            fontWeight: "600",
                            cursor: "pointer",
                            minWidth: "125px",
                            opacity:
                              updatingId === reservation.id ? 0.6 : 1,
                          }}
                        >
                          {statuses.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        {updatingId === reservation.id && (
                          <small style={{ display: "block" }}>
                            Updating...
                          </small>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="admin-footer">
          © {new Date().getFullYear()} The Urban Plate. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default AdminDashboard;
