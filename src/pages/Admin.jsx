import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import logo from '../assets/amak_logo.png';
import './Admin.css';
import config from '../config';

function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchBookings, setSearchBookings] = useState('');
  const [filterBookingStatus, setFilterBookingStatus] = useState('all');
  const [searchUsers, setSearchUsers] = useState('');
  const [filterUserRole, setFilterUserRole] = useState('all');

  const API_URL = config.API_URL;

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/dashboard');
      return;
    }
    fetchStats();
    fetchUsers();
    fetchBookings();
  }, [user]);

  const getAuthHeaders = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  });

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/stats`, getAuthHeaders());
      setStats(response.data.stats);
    } catch (error) {
      console.error('Erreur lors de la récupération des statistiques:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/admin/users`, getAuthHeaders());
      setUsers(response.data.users);
    } catch (error) {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/bookings/all`, getAuthHeaders());
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Erreur lors de la récupération des réservations:', error);
    }
  };

  const handleChangeUserRole = async (userId, newRole) => {
    if (!confirm(`Changer le rôle de cet utilisateur en ${newRole}?`)) {
      return;
    }

    try {
      await axios.patch(
        `${API_URL}/api/admin/users/${userId}/role`,
        { role: newRole },
        getAuthHeaders()
      );
      fetchUsers();
      alert('Rôle mis à jour avec succès');
    } catch (error) {
      alert('Erreur lors de la mise à jour du rôle');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  // Filter bookings
  const filteredBookings = bookings.filter(booking => {
    const matchesSearch =
      booking.booking_number.toLowerCase().includes(searchBookings.toLowerCase()) ||
      booking.flight_number.toLowerCase().includes(searchBookings.toLowerCase()) ||
      booking.departure_city.toLowerCase().includes(searchBookings.toLowerCase()) ||
      booking.arrival_city.toLowerCase().includes(searchBookings.toLowerCase()) ||
      `${booking.passenger_first_name} ${booking.passenger_last_name}`.toLowerCase().includes(searchBookings.toLowerCase());
    const matchesStatus = filterBookingStatus === 'all' || booking.status === filterBookingStatus;
    return matchesSearch && matchesStatus;
  });

  // Filter users
  const filteredUsers = users.filter(u => {
    const matchesSearch =
      u.email.toLowerCase().includes(searchUsers.toLowerCase()) ||
      `${u.first_name} ${u.last_name}`.toLowerCase().includes(searchUsers.toLowerCase()) ||
      (u.phone && u.phone.includes(searchUsers));
    const matchesRole = filterUserRole === 'all' || u.role === filterUserRole;
    return matchesSearch && matchesRole;
  });

  if (loading) {
    return (
      <div className="loading-screen animate-fade-in">
        <div className="spinner pulse-animation"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <nav className="admin-nav animate-slide-down">
        <div className="nav-brand">
          <img src={logo} alt="AMAK Travel Agency" className="nav-logo animate-fade-in" />
        </div>
        <div className="nav-user">
          <span className="user-name animate-slide-in">{user?.firstName} {user?.lastName}</span>
          <button onClick={() => navigate('/dashboard')} className="btn-dashboard animate-pulse">
            Tableau de bord
          </button>
          <button onClick={logout} className="btn-logout animate-pulse">Déconnexion</button>
        </div>
      </nav>

      <div className="admin-content">
        <aside className="admin-sidebar animate-slide-right">
          <div className="admin-profile pulse-animation">
            <div className="admin-avatar glow-animation">
              {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
            </div>
            <h3>{user?.firstName} {user?.lastName}</h3>
            <p>{user?.email}</p>
            <span className="admin-badge shine-animation">▼ ADMIN</span>
          </div>

          <nav className="sidebar-menu">
            <button
              className={`menu-item ${activeTab === 'dashboard' ? 'active glow-animation' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <span className="menu-icon">■</span> Vue d'ensemble
            </button>
            <button
              className={`menu-item ${activeTab === 'bookings' ? 'active glow-animation' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              <span className="menu-icon">▪</span> Réservations
            </button>
            <button
              className={`menu-item ${activeTab === 'users' ? 'active glow-animation' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              <span className="menu-icon">●</span> Utilisateurs
            </button>
          </nav>
        </aside>

        <main className="admin-main">
          {activeTab === 'dashboard' && (
            <div className="dashboard-section animate-fade-in">
              <h2 className="section-title">VUE D'ENSEMBLE</h2>

              <div className="stats-grid">
                <div className="stat-card card-blue animate-scale-in" style={{ animationDelay: '0.1s' }}>
                  <div className="stat-icon">USERS</div>
                  <div className="stat-info">
                    <h3>Utilisateurs</h3>
                    <p className="stat-value counter-animation">{stats?.totalUsers || 0}</p>
                    <span className="stat-label">Total des utilisateurs</span>
                  </div>
                </div>

                <div className="stat-card card-green animate-scale-in" style={{ animationDelay: '0.2s' }}>
                  <div className="stat-icon">BOOKINGS</div>
                  <div className="stat-info">
                    <h3>Réservations</h3>
                    <p className="stat-value counter-animation">{stats?.totalBookings || 0}</p>
                    <span className="stat-label">Total des réservations</span>
                  </div>
                </div>

                <div className="stat-card card-purple animate-scale-in" style={{ animationDelay: '0.3s' }}>
                  <div className="stat-icon">REVENUE</div>
                  <div className="stat-info">
                    <h3>Revenu</h3>
                    <p className="stat-value counter-animation">{formatCurrency(stats?.totalRevenue || 0)}</p>
                    <span className="stat-label">Revenu total</span>
                  </div>
                </div>
              </div>

              <div className="recent-bookings animate-slide-up">
                <h3 className="subsection-title">RÉSERVATIONS RÉCENTES</h3>
                {stats?.recentBookings?.length > 0 ? (
                  <div className="table-container">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>N° Réservation</th>
                          <th>Vol</th>
                          <th>Passager</th>
                          <th>Utilisateur</th>
                          <th>Prix</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {stats.recentBookings.map((booking, index) => (
                          <tr key={booking.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.05}s` }}>
                            <td><strong>{booking.booking_number}</strong></td>
                            <td>{booking.flight_number}</td>
                            <td>{booking.passenger_first_name} {booking.passenger_last_name}</td>
                            <td>{booking.user_first_name} {booking.user_last_name}</td>
                            <td className="price">{formatCurrency(booking.price)}</td>
                            <td>{formatDate(booking.created_at)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="empty-text animate-fade-in">Aucune réservation récente</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-section animate-fade-in">
              <div className="section-header">
                <h2 className="section-title">TOUTES LES RÉSERVATIONS</h2>
                <div className="header-stats">
                  <span className="stat-badge animate-pulse">Total: {bookings.length}</span>
                  <span className="stat-badge animate-pulse">Affichées: {filteredBookings.length}</span>
                </div>
              </div>

              {/* Search and Filter Bar */}
              <div className="filter-bar animate-slide-down">
                <input
                  type="text"
                  placeholder="Rechercher par réservation, vol, ville, passager..."
                  value={searchBookings}
                  onChange={(e) => setSearchBookings(e.target.value)}
                  className="search-input"
                />
                <select
                  value={filterBookingStatus}
                  onChange={(e) => setFilterBookingStatus(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="confirmed">Confirmé</option>
                  <option value="cancelled">Annulé</option>
                  <option value="completed">Complété</option>
                </select>
              </div>

              {filteredBookings.length > 0 ? (
                <div className="table-container animate-slide-up">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>N° Réservation</th>
                        <th>Vol</th>
                        <th>Trajet</th>
                        <th>Départ</th>
                        <th>Passager</th>
                        <th>Utilisateur</th>
                        <th>Prix</th>
                        <th>Statut</th>
                        <th>Date création</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredBookings.map((booking, index) => (
                        <tr key={booking.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.03}s` }}>
                          <td><strong>{booking.booking_number}</strong></td>
                          <td>{booking.flight_number}</td>
                          <td>
                            <span className="route-info">
                              {booking.departure_city} <span className="route-arrow animate-float">→</span> {booking.arrival_city}
                            </span>
                          </td>
                          <td>{formatDate(booking.departure_date)}</td>
                          <td>{booking.passenger_first_name} {booking.passenger_last_name}</td>
                          <td>{booking.user_first_name} {booking.user_last_name}</td>
                          <td className="price">{formatCurrency(booking.price)}</td>
                          <td>
                            <span className={`status-badge status-${booking.status}`}>
                              {booking.status === 'confirmed' ? '✓ Confirmé' :
                               booking.status === 'cancelled' ? '✗ Annulé' : '✓ Complété'}
                            </span>
                          </td>
                          <td>{formatDate(booking.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state animate-fade-in">
                  <div className="empty-icon">×</div>
                  <p>Aucune réservation trouvée</p>
                  {searchBookings && (
                    <button
                      onClick={() => { setSearchBookings(''); setFilterBookingStatus('all'); }}
                      className="btn-reset"
                    >
                      Réinitialiser les filtres
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === 'users' && (
            <div className="users-section animate-fade-in">
              <div className="section-header">
                <h2 className="section-title">GESTION DES UTILISATEURS</h2>
                <div className="header-stats">
                  <span className="stat-badge animate-pulse">Total: {users.length}</span>
                  <span className="stat-badge animate-pulse">Affichés: {filteredUsers.length}</span>
                </div>
              </div>

              {/* Search and Filter Bar */}
              <div className="filter-bar animate-slide-down">
                <input
                  type="text"
                  placeholder="Rechercher par nom, email, téléphone..."
                  value={searchUsers}
                  onChange={(e) => setSearchUsers(e.target.value)}
                  className="search-input"
                />
                <select
                  value={filterUserRole}
                  onChange={(e) => setFilterUserRole(e.target.value)}
                  className="filter-select"
                >
                  <option value="all">Tous les rôles</option>
                  <option value="user">Utilisateur</option>
                  <option value="admin">Admin</option>
                </select>
              </div>

              {filteredUsers.length > 0 ? (
                <div className="table-container animate-slide-up">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Email</th>
                        <th>Téléphone</th>
                        <th>Rôle</th>
                        <th>Date d'inscription</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map((u, index) => (
                        <tr key={u.id} className="animate-fade-in" style={{ animationDelay: `${index * 0.03}s` }}>
                          <td>{u.id}</td>
                          <td>{u.first_name} {u.last_name}</td>
                          <td>{u.email}</td>
                          <td>{u.phone || '-'}</td>
                          <td>
                            <span className={`role-badge role-${u.role} ${u.role === 'admin' ? 'shine-animation' : ''}`}>
                              {u.role === 'admin' ? '▼ ADMIN' : '● USER'}
                            </span>
                          </td>
                          <td>{formatDate(u.created_at)}</td>
                          <td>
                            {u.id !== user.id && (
                              <select
                                value={u.role}
                                onChange={(e) => handleChangeUserRole(u.id, e.target.value)}
                                className="role-select"
                              >
                                <option value="user">Utilisateur</option>
                                <option value="admin">Admin</option>
                              </select>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state animate-fade-in">
                  <div className="empty-icon">×</div>
                  <p>Aucun utilisateur trouvé</p>
                  {searchUsers && (
                    <button
                      onClick={() => { setSearchUsers(''); setFilterUserRole('all'); }}
                      className="btn-reset"
                    >
                      Réinitialiser les filtres
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default Admin;
