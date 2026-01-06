import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../assets/amak_logo.png';
import './Dashboard.css';
import config from '../config';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const [stats, setStats] = useState({ total: 0, confirmed: 0, cancelled: 0, totalSpent: 0 });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const API_URL = config.API_URL;

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    // Calculate stats when bookings change
    const total = bookings.length;
    const confirmed = bookings.filter(b => b.status === 'confirmed').length;
    const cancelled = bookings.filter(b => b.status === 'cancelled').length;
    const totalSpent = bookings.reduce((sum, b) => sum + parseFloat(b.price || 0), 0);
    setStats({ total, confirmed, cancelled, totalSpent });
  }, [bookings]);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_URL}/api/bookings/my-bookings`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!confirm('Êtes-vous sûr de vouloir annuler cette réservation?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.patch(
        `${API_URL}/api/bookings/${bookingId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      fetchBookings();
      alert('Réservation annulée avec succès');
    } catch (error) {
      alert('Erreur lors de l\'annulation de la réservation');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      confirmed: { label: 'Confirmé', class: 'status-confirmed', icon: '✓' },
      cancelled: { label: 'Annulé', class: 'status-cancelled', icon: '✗' },
      completed: { label: 'Complété', class: 'status-completed', icon: '✓' }
    };

    const config = statusConfig[status] || statusConfig.confirmed;

    return (
      <span className={`status-badge ${config.class}`}>
        <span className="status-icon">{config.icon}</span>
        {config.label}
      </span>
    );
  };

  // Filter bookings based on search and status filter
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.flight_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.departure_city.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.arrival_city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || booking.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <img src={logo} alt="AMAK Travel Agency" className="nav-logo animate-fade-in" />
        </div>
        <div className="nav-user">
          <span className="user-name animate-slide-in">{user?.firstName} {user?.lastName}</span>
          <button onClick={handleLogout} className="btn-logout animate-pulse">Déconnexion</button>
        </div>
      </nav>

      <div className="dashboard-content">
        <aside className="dashboard-sidebar animate-slide-right">
          <div className="user-profile">
            <div className="user-avatar pulse-animation">
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </div>
            <h3>{user?.firstName} {user?.lastName}</h3>
            <p>{user?.email}</p>
            {user?.role === 'admin' && (
              <span className="admin-badge shine-animation">▼ ADMIN</span>
            )}
          </div>

          <nav className="sidebar-menu">
            <button
              className={`menu-item ${activeTab === 'stats' ? 'active' : ''}`}
              onClick={() => setActiveTab('stats')}
            >
              <span className="menu-icon">■</span> Statistiques
            </button>
            <button
              className={`menu-item ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <span className="menu-icon">▪</span> Mes Réservations
            </button>
            <button
              className={`menu-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <span className="menu-icon">●</span> Mon Profil
            </button>
            <button
              className="menu-item"
              onClick={() => navigate('/discover')}
            >
              <span className="menu-icon">◆</span> Découvertes
            </button>
            <button
              className="menu-item"
              onClick={() => navigate('/')}
            >
              <span className="menu-icon">▶</span> Accueil
            </button>
            {user?.role === 'admin' && (
              <button
                className="menu-item admin-menu glow-animation"
                onClick={() => navigate('/admin')}
              >
                <span className="menu-icon">▼</span> Administration
              </button>
            )}
          </nav>
        </aside>

        <main className="dashboard-main">
          {activeTab === 'stats' && (
            <div className="stats-section animate-fade-in">
              <div className="section-header">
                <h2>📊 Mes Statistiques</h2>
              </div>

              <div className="stats-grid">
                <div className="stat-card card-blue animate-scale-in" style={{ animationDelay: '0.1s' }}>
                  <div className="stat-icon">BOOKINGS</div>
                  <div className="stat-info">
                    <h3>Total Réservations</h3>
                    <p className="stat-value counter-animation">{stats.total}</p>
                  </div>
                </div>

                <div className="stat-card card-green animate-scale-in" style={{ animationDelay: '0.2s' }}>
                  <div className="stat-icon">CONFIRMED</div>
                  <div className="stat-info">
                    <h3>Confirmées</h3>
                    <p className="stat-value counter-animation">{stats.confirmed}</p>
                  </div>
                </div>

                <div className="stat-card card-red animate-scale-in" style={{ animationDelay: '0.3s' }}>
                  <div className="stat-icon">CANCELLED</div>
                  <div className="stat-info">
                    <h3>Annulées</h3>
                    <p className="stat-value counter-animation">{stats.cancelled}</p>
                  </div>
                </div>

                <div className="stat-card card-purple animate-scale-in" style={{ animationDelay: '0.4s' }}>
                  <div className="stat-icon">SPENT</div>
                  <div className="stat-info">
                    <h3>Total Dépensé</h3>
                    <p className="stat-value counter-animation">{stats.totalSpent.toFixed(2)} €</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-section animate-fade-in">
              <div className="section-header">
                <h2>Mes Réservations</h2>
                <button onClick={() => navigate('/')} className="btn-new-booking">
                  + Nouvelle Réservation
                </button>
              </div>

              {/* Search and Filter Bar */}
              <div className="filter-bar animate-slide-down">
                <input
                  type="text"
                  placeholder="Rechercher par vol, ville..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="confirmed">Confirmé</option>
                  <option value="cancelled">Annulé</option>
                  <option value="completed">Complété</option>
                </select>
              </div>

              {loading ? (
                <div className="loading">
                  <div className="spinner"></div>
                  <p>Chargement...</p>
                </div>
              ) : filteredBookings.length === 0 ? (
                <div className="empty-state animate-fade-in">
                  <div className="empty-icon">×</div>
                  <p>Aucune réservation trouvée</p>
                  <button onClick={() => navigate('/')} className="btn-primary">
                    Rechercher un vol
                  </button>
                </div>
              ) : (
                <div className="bookings-grid">
                  {filteredBookings.map((booking, index) => (
                    <div
                      key={booking.id}
                      className="booking-card animate-slide-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="booking-header">
                        <div>
                          <h3>Vol {booking.flight_number}</h3>
                          <p className="booking-number">#{booking.booking_number}</p>
                        </div>
                        {getStatusBadge(booking.status)}
                      </div>

                      <div className="booking-route">
                        <div className="route-city">
                          <span className="city-label">De</span>
                          <span className="city-name">{booking.departure_city}</span>
                        </div>
                        <div className="route-arrow animate-float">→</div>
                        <div className="route-city">
                          <span className="city-label">À</span>
                          <span className="city-name">{booking.arrival_city}</span>
                        </div>
                      </div>

                      <div className="booking-details">
                        <div className="detail-item">
                          <span className="detail-label">▸ Départ</span>
                          <span className="detail-value">{formatDate(booking.departure_date)}</span>
                        </div>
                        {booking.return_date && (
                          <div className="detail-item">
                            <span className="detail-label">◂ Retour</span>
                            <span className="detail-value">{formatDate(booking.return_date)}</span>
                          </div>
                        )}
                        <div className="detail-item">
                          <span className="detail-label">▪ Passager</span>
                          <span className="detail-value">
                            {booking.passenger_first_name} {booking.passenger_last_name}
                          </span>
                        </div>
                        <div className="detail-item">
                          <span className="detail-label">■ Prix</span>
                          <span className="detail-value price">{booking.price} €</span>
                        </div>
                      </div>

                      {booking.status === 'confirmed' && (
                        <div className="booking-actions">
                          <button
                            onClick={() => handleCancelBooking(booking.id)}
                            className="btn-cancel"
                          >
                            Annuler la réservation
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="profile-section animate-fade-in">
              <div className="section-header">
                <h2>Mon Profil</h2>
              </div>

              <div className="profile-card">
                <div className="profile-avatar-large pulse-animation">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </div>
                <div className="profile-info">
                  <div className="info-group">
                    <label>Prénom</label>
                    <p>{user?.firstName}</p>
                  </div>
                  <div className="info-group">
                    <label>Nom</label>
                    <p>{user?.lastName}</p>
                  </div>
                  <div className="info-group">
                    <label>Email</label>
                    <p>{user?.email}</p>
                  </div>
                  <div className="info-group">
                    <label>Rôle</label>
                    <p>
                      {user?.role === 'admin' ? (
                        <span className="admin-badge shine-animation">▼ ADMIN</span>
                      ) : (
                        <span className="user-badge">● USER</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
