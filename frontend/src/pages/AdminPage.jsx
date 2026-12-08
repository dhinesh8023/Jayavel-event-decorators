import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Crown,
  Download,
  Lock,
  LogOut,
  Search,
  Trash2,
  TrendingUp,
  Users,
  Calendar,
  ArrowLeft,
  Save,
  Utensils,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import {
  deleteBookingAdmin,
  downloadAdminPdfReport,
  fetchAdminOverview,
  getStoredAdminToken,
  loginAdmin,
  setStoredAdminToken,
  toggleBlockedDateAdmin,
  updateBookingAdmin
} from '../services/api';
import { BUSINESS_INFO } from '../data/businessInfo';
import { DualBrandLogos } from '../components/BrandLogo';
import { AnimatedBackdrop } from '../components/AnimatedBackdrop';
import { ThemeToggleButton } from '../components/ThemeToggleButton';
import { AdminSiteEditor } from '../components/AdminSiteEditor';

const STATUS_OPTIONS = [
  'Enquiry Submitted',
  'Under Review',
  'Quotation Prepared',
  'Awaiting Approval',
  'Awaiting Payment',
  'Confirmed',
  'Event In Progress',
  'Completed',
  'Cancelled'
];

function formatInr(val) {
  return `₹${Number(val || 0).toLocaleString('en-IN')}`;
}

export function AdminPage() {
  const [token, setToken] = useState(getStoredAdminToken());
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [data, setData] = useState(null);
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState('');

  // Filters
  const [monthFilter, setMonthFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [search, setSearch] = useState('');

  // Active Sub-Tab inside Admin
  const [tab, setTab] = useState('orders'); // 'orders' | 'monthly' | 'insights' | 'calendar' | 'audit'
  const [editingId, setEditingId] = useState(null);
  const [editDraft, setEditDraft] = useState({});
  const [pdfBusy, setPdfBusy] = useState(false);
  const [actionMsg, setActionMsg] = useState('');

  // Calendar Blocker
  const [blockDateInput, setBlockDateInput] = useState('');
  const [blockReasonInput, setBlockReasonInput] = useState('Full Capacity / Reserved');

  const loadDashboard = useCallback(async () => {
    if (!token) return;
    setLoadingData(true);
    setDataError('');
    try {
      const overview = await fetchAdminOverview({
        month: monthFilter,
        status: statusFilter,
        serviceMode: serviceFilter,
        search
      });
      setData(overview);
    } catch (err) {
      if (err.message.toLowerCase().includes('session') || err.message.toLowerCase().includes('auth')) {
        setStoredAdminToken('');
        setToken('');
      }
      setDataError(err.message);
    } finally {
      setLoadingData(false);
    }
  }, [token, monthFilter, statusFilter, serviceFilter, search]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await loginAdmin(password);
      setToken(res.token);
      setPassword('');
    } catch (err) {
      setAuthError(err.message || 'Login failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    setStoredAdminToken('');
    setToken('');
    setData(null);
  };

  const handleDownloadPdf = async () => {
    setPdfBusy(true);
    try {
      await downloadAdminPdfReport({
        month: monthFilter,
        status: statusFilter,
        serviceMode: serviceFilter
      });
    } catch (err) {
      setDataError(err.message);
    } finally {
      setPdfBusy(false);
    }
  };

  const startEdit = (b) => {
    setEditingId(b.id);
    setEditDraft({
      status: b.status,
      quotationAmount: b.quotationAmount ?? 0,
      amountPaid: b.amountPaid ?? 0,
      paymentMethod: b.paymentMethod || 'Pending',
      adminNotes: b.adminNotes || ''
    });
  };

  const saveEdit = async (id) => {
    try {
      await updateBookingAdmin(id, editDraft);
      setEditingId(null);
      setActionMsg(`Updated booking ${id}`);
      loadDashboard();
    } catch (err) {
      setDataError(err.message);
    }
  };

  const removeBooking = async (id) => {
    if (!window.confirm(`Delete booking ${id}?`)) return;
    try {
      await deleteBookingAdmin(id);
      setActionMsg(`Deleted booking ${id}`);
      loadDashboard();
    } catch (err) {
      setDataError(err.message);
    }
  };

  const handleBlockDate = async (e) => {
    e.preventDefault();
    if (!blockDateInput) return;
    try {
      await toggleBlockedDateAdmin({
        date: blockDateInput,
        reason: blockReasonInput,
        blocked: true
      });
      setBlockDateInput('');
      loadDashboard();
    } catch (err) {
      setDataError(err.message);
    }
  };

  const handleUnblockDate = async (date) => {
    try {
      await toggleBlockedDateAdmin({ date, blocked: false });
      loadDashboard();
    } catch (err) {
      setDataError(err.message);
    }
  };

  if (!token) {
    return (
      <div
        style={{
          minHeight: '100vh',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.25rem'
        }}
      >
        <AnimatedBackdrop imageUrl="/images/backgrounds/bg-stage-1.jpg" opacity={0.3} />
        <div
          className="glass-panel-strong"
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            maxWidth: '440px',
            padding: '2rem',
            background: 'var(--bg-card)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <DualBrandLogos size={42} gap={-10} />
              <div>
                <div className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                  Jayavel Admin Portal
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Owner: {BUSINESS_INFO.leadership.owner} · Co-Owner: {BUSINESS_INFO.leadership.coOwner}
                </div>
              </div>
            </div>
            <ThemeToggleButton compact />
          </div>

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.84rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                <Lock size={14} style={{ verticalAlign: 'middle', marginRight: 5 }} color="#B08D57" />
                Owner Admin Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                style={{
                  width: '100%',
                  padding: '0.72rem 0.95rem',
                  borderRadius: '10px',
                  border: '1px solid var(--border-sand)',
                  background: 'var(--bg-ivory)',
                  fontSize: '0.95rem'
                }}
              />
            </div>

            {authError && (
              <div
                style={{
                  padding: '0.65rem 0.85rem',
                  borderRadius: '10px',
                  background: 'rgba(167,123,101,0.16)',
                  border: '1px solid var(--accent-rose)',
                  fontSize: '0.84rem'
                }}
              >
                {authError}
              </div>
            )}

            <button type="submit" disabled={authLoading} className="btn-gold">
              {authLoading ? 'Verifying...' : 'Sign In to Admin Dashboard'}
            </button>

            <Link to="/" className="btn-outline-gold btn-sm" style={{ justifyContent: 'center' }}>
              <ArrowLeft size={15} />
              Return to Customer Website
            </Link>
          </form>
        </div>
      </div>
    );
  }

  const overall = data?.analytics?.overall;
  const activeStats = monthFilter ? data?.filteredAnalytics?.overall : overall;
  const monthlyRows = data?.analytics?.monthlyBreakdown || [];
  const topDecor = (monthFilter ? data?.filteredAnalytics : data?.analytics)?.topDecorations || [];
  const topCatering =
    (monthFilter ? data?.filteredAnalytics : data?.analytics)?.topCateringItems || [];
  const topCategories =
    (monthFilter ? data?.filteredAnalytics : data?.analytics)?.topCateringCategories || [];
  const maxDecorOrders = Math.max(1, ...(topDecor.map((d) => d.orders) || [1]));
  const maxDishOrders = Math.max(1, ...(topCatering.map((c) => c.orders) || [1]));

  return (
    <div style={{ minHeight: '100vh', position: 'relative', fontFamily: 'var(--font-ui)' }}>
      <AnimatedBackdrop imageUrl="/images/backgrounds/bg-stage-4.jpg" opacity={0.18} />
      {/* Top Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 30,
          background: 'var(--bg-header)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-sand)',
          padding: '0.85rem 1.25rem'
        }}
      >
        <div
          style={{
            maxWidth: '1340px',
            margin: '0 auto',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <DualBrandLogos size={38} gap={-10} />
            <div>
              <h1 style={{ fontSize: '1.15rem', lineHeight: 1.2 }}>
                JAYAVEL ADMIN DASHBOARD
              </h1>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Owner: {BUSINESS_INFO.leadership.owner} · Co-Owner: {BUSINESS_INFO.leadership.coOwner} ·
                Store: <strong>{data?.storageMode || '...'}</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
            <ThemeToggleButton />
            <button
              type="button"
              onClick={() => setTab('editor')}
              className="btn-outline-gold btn-sm"
            >
              Edit Website
            </button>
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={pdfBusy}
              className="btn-gold btn-sm"
            >
              <Download size={15} />
              {pdfBusy ? 'Generating PDF...' : `Download PDF (${monthFilter || 'Overall'})`}
            </button>
            <Link to="/" className="btn-outline-gold btn-sm">
              <ArrowLeft size={15} />
              Website
            </Link>
            <button type="button" onClick={handleLogout} className="btn-outline-gold btn-sm">
              <LogOut size={15} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={{ position: 'relative', zIndex: 2, maxWidth: '1340px', margin: '0 auto', padding: '1.5rem 1.15rem 3rem' }}>
        {dataError && (
          <div
            style={{
              padding: '0.85rem 1rem',
              borderRadius: '12px',
              background: 'rgba(167,123,101,0.16)',
              border: '1px solid var(--accent-rose)',
              marginBottom: '1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <AlertCircle size={18} color="#A77B65" />
            <span>{dataError}</span>
          </div>
        )}

        {actionMsg && (
          <div
            style={{
              padding: '0.7rem 1rem',
              borderRadius: '12px',
              background: 'rgba(176,141,87,0.14)',
              border: '1px solid var(--border-gold)',
              marginBottom: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.88rem'
            }}
          >
            <span>
              <CheckCircle2 size={16} color="#B08D57" style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {actionMsg}
            </span>
            <button
              type="button"
              onClick={() => setActionMsg('')}
              style={{ border: 'none', background: 'transparent', cursor: 'pointer', fontWeight: 600 }}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Overall vs Selected Month Summary Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 215px), 1fr))',
            gap: '0.9rem',
            marginBottom: '1.5rem'
          }}
        >
          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-warm-grey)', textTransform: 'uppercase', fontWeight: 600 }}>
              {monthFilter ? `Orders in ${monthFilter}` : 'Overall Total Orders'}
            </div>
            <div className="font-display" style={{ fontSize: '1.9rem', color: 'var(--text-espresso)', fontWeight: 700 }}>
              {activeStats?.totalOrders ?? 0}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Deco: {activeStats?.byServiceMode?.decoration ?? 0} · Catering:{' '}
              {activeStats?.byServiceMode?.catering ?? 0} · Both: {activeStats?.byServiceMode?.both ?? 0}
            </div>
          </div>

          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-warm-grey)', textTransform: 'uppercase', fontWeight: 600 }}>
              Pending / Confirmed / Done
            </div>
            <div className="font-display" style={{ fontSize: '1.9rem', color: 'var(--accent-gold-dark)', fontWeight: 700 }}>
              {activeStats?.pendingEnquiries ?? 0} / {activeStats?.confirmedOrders ?? 0} /{' '}
              {activeStats?.completedOrders ?? 0}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Total Guests: {(activeStats?.totalGuests ?? 0).toLocaleString('en-IN')}
            </div>
          </div>

          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-warm-grey)', textTransform: 'uppercase', fontWeight: 600 }}>
              {monthFilter ? `Quoted (${monthFilter})` : 'Overall Quoted Revenue'}
            </div>
            <div className="font-display" style={{ fontSize: '1.85rem', color: 'var(--text-espresso)', fontWeight: 700 }}>
              {formatInr(activeStats?.totalQuotedRevenue)}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Advance Received: {formatInr(activeStats?.totalAdvancePaid)}
            </div>
          </div>

          <div className="ivory-card" style={{ padding: '1.1rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-warm-grey)', textTransform: 'uppercase', fontWeight: 600 }}>
              Outstanding Balance
            </div>
            <div className="font-display" style={{ fontSize: '1.85rem', color: 'var(--accent-rose)', fontWeight: 700 }}>
              {formatInr(activeStats?.totalOutstandingBalance)}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Excludes cancelled bookings
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.35rem' }}>
          {[
            { id: 'orders', label: 'Customer Details & Orders', icon: Users },
            { id: 'monthly', label: 'Monthly vs Overall Calculations', icon: Calendar },
            { id: 'insights', label: 'Top Decorations & Catering (Growth)', icon: TrendingUp },
            { id: 'editor', label: 'Edit Entire Website', icon: Sparkles },
            { id: 'calendar', label: 'Blocked Dates', icon: Calendar },
            { id: 'audit', label: 'Audit Logs', icon: Lock }
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`filter-chip ${tab === t.id ? 'active' : ''}`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Icon size={15} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Filter Bar (Shared for Orders, Monthly & PDF) */}
        <div
          className="ivory-card"
          style={{
            padding: '1rem',
            marginBottom: '1.35rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
            gap: '0.75rem',
            alignItems: 'center'
          }}
        >
          <div style={{ position: 'relative' }}>
            <Search size={15} color="#81766B" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, ID, model..."
              style={{
                width: '100%',
                padding: '0.55rem 0.75rem 0.55rem 2rem',
                borderRadius: '10px',
                border: '1px solid var(--border-sand)',
                background: 'var(--bg-ivory)',
                fontSize: '0.86rem'
              }}
            />
          </div>

          <input
            type="month"
            value={monthFilter}
            onChange={(e) => setMonthFilter(e.target.value)}
            aria-label="Filter by month"
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '10px',
              border: '1px solid var(--border-sand)',
              background: 'var(--bg-ivory)',
              fontSize: '0.86rem'
            }}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '10px',
              border: '1px solid var(--border-sand)',
              background: 'var(--bg-ivory)',
              fontSize: '0.86rem'
            }}
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            style={{
              padding: '0.55rem 0.75rem',
              borderRadius: '10px',
              border: '1px solid var(--border-sand)',
              background: 'var(--bg-ivory)',
              fontSize: '0.86rem'
            }}
          >
            <option value="">All Service Types</option>
            <option value="decoration">Decoration Only</option>
            <option value="catering">Catering Only</option>
            <option value="both">Both Deco &amp; Catering</option>
          </select>

          {(monthFilter || statusFilter || serviceFilter || search) && (
            <button
              type="button"
              onClick={() => {
                setMonthFilter('');
                setStatusFilter('');
                setServiceFilter('');
                setSearch('');
              }}
              className="btn-outline-gold btn-sm"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* TAB 1: Customer Details & Orders */}
        {tab === 'orders' && (
          <div className="ivory-card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 style={{ fontSize: '1.25rem' }}>
                Customer Bookings &amp; Order Details ({data?.bookings?.length ?? 0})
              </h2>
              {loadingData && <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Refreshing...</span>}
            </div>

            {!data?.bookings || data.bookings.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                No customer bookings match the current filter. New enquiries submitted on the
                customer website appear here automatically.
              </div>
            ) : (
              <div className="responsive-table-wrap">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', minWidth: '860px' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-sand)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.65rem' }}>Booking ID &amp; Customer</th>
                      <th style={{ padding: '0.65rem' }}>Event &amp; Venue</th>
                      <th style={{ padding: '0.65rem' }}>Decoration / Catering</th>
                      <th style={{ padding: '0.65rem' }}>Financials</th>
                      <th style={{ padding: '0.65rem' }}>Status</th>
                      <th style={{ padding: '0.65rem' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.bookings.map((b) => {
                      const balance = Math.max(0, Number(b.quotationAmount || 0) - Number(b.amountPaid || 0));
                      const isEditing = editingId === b.id;
                      return (
                        <tr key={b.id} style={{ borderBottom: '1px solid var(--border-sand)', verticalAlign: 'top' }}>
                          <td style={{ padding: '0.75rem 0.65rem' }}>
                            <div style={{ fontWeight: 700, color: 'var(--accent-gold-dark)' }}>{b.id}</div>
                            <div style={{ fontWeight: 600 }}>{b.fullName}</div>
                            <div style={{ color: 'var(--text-muted)' }}>Mob: {b.mobile}</div>
                            {b.email && <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{b.email}</div>}
                          </td>
                          <td style={{ padding: '0.75rem 0.65rem' }}>
                            <div style={{ fontWeight: 600 }}>{b.eventType}</div>
                            <div>Date: <strong>{b.eventDate}</strong> {b.eventTime}</div>
                            <div style={{ color: 'var(--text-muted)' }}>{b.venueName || 'Venue TBD'}, {b.eventLocation}</div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Guests: {b.guestCount}</div>
                          </td>
                          <td style={{ padding: '0.75rem 0.65rem' }}>
                            <div style={{ fontWeight: 600, textTransform: 'uppercase', fontSize: '0.74rem', color: 'var(--accent-gold-dark)' }}>
                              {b.serviceMode}
                            </div>
                            {b.serviceMode !== 'catering' && (
                              <div>
                                Decor: <strong>{b.decoration?.modelNo || 'Custom'}</strong> ({formatInr(b.decoration?.modelPrice)})
                              </div>
                            )}
                            {b.serviceMode !== 'decoration' && (
                              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                Catering: {b.catering?.dietaryPreference} · {b.catering?.items?.length || 0} dish(es)
                                {b.catering?.items?.length > 0 && (
                                  <div style={{ marginTop: 2 }}>
                                    {b.catering.items.slice(0, 4).map((i) => i.name).join(', ')}
                                    {b.catering.items.length > 4 ? '...' : ''}
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                          <td style={{ padding: '0.75rem 0.65rem' }}>
                            {isEditing ? (
                              <div style={{ display: 'grid', gap: '0.35rem' }}>
                                <label style={{ fontSize: '0.72rem' }}>Quoted (₹)</label>
                                <input
                                  type="number"
                                  value={editDraft.quotationAmount}
                                  onChange={(e) => setEditDraft((d) => ({ ...d, quotationAmount: e.target.value }))}
                                  style={{ width: 110, padding: '0.25rem 0.4rem', borderRadius: 6, border: '1px solid var(--border-sand)' }}
                                />
                                <label style={{ fontSize: '0.72rem' }}>Paid (₹)</label>
                                <input
                                  type="number"
                                  value={editDraft.amountPaid}
                                  onChange={(e) => setEditDraft((d) => ({ ...d, amountPaid: e.target.value }))}
                                  style={{ width: 110, padding: '0.25rem 0.4rem', borderRadius: 6, border: '1px solid var(--border-sand)' }}
                                />
                                <select
                                  value={editDraft.paymentMethod}
                                  onChange={(e) => setEditDraft((d) => ({ ...d, paymentMethod: e.target.value }))}
                                  style={{ width: 120, padding: '0.25rem', borderRadius: 6, border: '1px solid var(--border-sand)' }}
                                >
                                  <option>Pending</option>
                                  <option>Cash</option>
                                  <option>UPI</option>
                                  <option>Razorpay</option>
                                  <option>Bank Transfer</option>
                                </select>
                              </div>
                            ) : (
                              <>
                                <div>Quoted: <strong>{formatInr(b.quotationAmount)}</strong></div>
                                <div>Paid: <strong>{formatInr(b.amountPaid)}</strong></div>
                                <div style={{ color: balance > 0 ? 'var(--accent-rose)' : 'var(--text-muted)' }}>
                                  Balance: {formatInr(balance)} ({b.paymentMethod || 'Pending'})
                                </div>
                              </>
                            )}
                          </td>
                          <td style={{ padding: '0.75rem 0.65rem' }}>
                            {isEditing ? (
                              <div style={{ display: 'grid', gap: '0.35rem' }}>
                                <select
                                  value={editDraft.status}
                                  onChange={(e) => setEditDraft((d) => ({ ...d, status: e.target.value }))}
                                  style={{ padding: '0.3rem', borderRadius: 6, border: '1px solid var(--border-sand)' }}
                                >
                                  {STATUS_OPTIONS.map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                  ))}
                                </select>
                                <input
                                  type="text"
                                  placeholder="Admin notes..."
                                  value={editDraft.adminNotes}
                                  onChange={(e) => setEditDraft((d) => ({ ...d, adminNotes: e.target.value }))}
                                  style={{ padding: '0.28rem 0.45rem', borderRadius: 6, border: '1px solid var(--border-sand)' }}
                                />
                              </div>
                            ) : (
                              <>
                                <span
                                  style={{
                                    display: 'inline-block',
                                    padding: '0.22rem 0.6rem',
                                    borderRadius: '999px',
                                    background: 'rgba(176,141,87,0.16)',
                                    color: 'var(--accent-gold-dark)',
                                    fontWeight: 600,
                                    fontSize: '0.76rem'
                                  }}
                                >
                                  {b.status}
                                </span>
                                {b.adminNotes && (
                                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
                                    {b.adminNotes}
                                  </div>
                                )}
                              </>
                            )}
                          </td>
                          <td style={{ padding: '0.75rem 0.65rem' }}>
                            {isEditing ? (
                              <div style={{ display: 'flex', gap: '0.35rem' }}>
                                <button type="button" onClick={() => saveEdit(b.id)} className="btn-gold btn-sm">
                                  <Save size={14} /> Save
                                </button>
                                <button type="button" onClick={() => setEditingId(null)} className="btn-outline-gold btn-sm">
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <div style={{ display: 'flex', gap: '0.35rem' }}>
                                <button type="button" onClick={() => startEdit(b)} className="btn-outline-gold btn-sm">
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeBooking(b.id)}
                                  aria-label={`Delete ${b.id}`}
                                  style={{
                                    padding: '0.45rem 0.6rem',
                                    borderRadius: '999px',
                                    border: '1px solid var(--border-sand)',
                                    background: 'var(--bg-ivory)',
                                    cursor: 'pointer'
                                  }}
                                >
                                  <Trash2 size={14} color="#A77B65" />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Monthly vs Overall Calculations */}
        {tab === 'monthly' && (
          <div className="ivory-card" style={{ padding: '1.35rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.4rem' }}>
              Monthly Order &amp; Revenue Calculation (Separate from Overall)
            </h2>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
              Click any month row to filter Customer Orders and generate a Month-Specific PDF report.
            </p>
            {monthlyRows.length === 0 ? (
              <p style={{ color: 'var(--text-muted)' }}>No monthly order data recorded yet.</p>
            ) : (
              <div className="responsive-table-wrap">
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', minWidth: '720px' }}>
                  <thead>
                    <tr style={{ borderBottom: '2px solid var(--border-sand)', textAlign: 'left', color: 'var(--text-muted)' }}>
                      <th style={{ padding: '0.65rem' }}>Month</th>
                      <th style={{ padding: '0.65rem' }}>Total Orders</th>
                      <th style={{ padding: '0.65rem' }}>Deco / Catering / Both</th>
                      <th style={{ padding: '0.65rem' }}>Guests</th>
                      <th style={{ padding: '0.65rem' }}>Quoted Revenue</th>
                      <th style={{ padding: '0.65rem' }}>Paid</th>
                      <th style={{ padding: '0.65rem' }}>Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {monthlyRows.map((m) => (
                      <tr
                        key={m.month}
                        onClick={() => {
                          setMonthFilter(m.month);
                          setTab('orders');
                        }}
                        style={{
                          borderBottom: '1px solid var(--border-sand)',
                          cursor: 'pointer',
                          background: monthFilter === m.month ? 'rgba(176,141,87,0.1)' : 'transparent'
                        }}
                      >
                        <td style={{ padding: '0.7rem 0.65rem', fontWeight: 700, color: 'var(--accent-gold-dark)' }}>
                          {m.month}
                        </td>
                        <td style={{ padding: '0.7rem 0.65rem', fontWeight: 600 }}>{m.orders}</td>
                        <td style={{ padding: '0.7rem 0.65rem' }}>
                          {m.decorationOrders} / {m.cateringOrders} / {m.bothOrders}
                        </td>
                        <td style={{ padding: '0.7rem 0.65rem' }}>{m.guests.toLocaleString('en-IN')}</td>
                        <td style={{ padding: '0.7rem 0.65rem', fontWeight: 600 }}>{formatInr(m.quotedRevenue)}</td>
                        <td style={{ padding: '0.7rem 0.65rem' }}>{formatInr(m.advanceCollected)}</td>
                        <td style={{ padding: '0.7rem 0.65rem', color: 'var(--accent-rose)' }}>
                          {formatInr(m.outstandingBalance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Business Growth — Most Ordered Decorations & Catering */}
        {tab === 'insights' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: '1.25rem' }}>
            <div className="ivory-card" style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <Sparkles size={19} color="#B08D57" />
                <h2 style={{ fontSize: '1.2rem' }}>Most-Ordered Wedding Decorations</h2>
              </div>
              {topDecor.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  No decoration model orders yet. As customers book JSD models, your top-performing
                  stage designs rank here automatically.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  {topDecor.map((d, idx) => (
                    <div key={d.modelNo}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginBottom: '0.25rem' }}>
                        <span>
                          <strong>#{idx + 1} {d.modelNo}</strong> — {d.title}
                        </span>
                        <span style={{ fontWeight: 700, color: 'var(--accent-gold-dark)' }}>
                          {d.orders} order(s) · {formatInr(d.totalRevenue)}
                        </span>
                      </div>
                      <div style={{ height: 8, borderRadius: 999, background: 'var(--bg-ivory)', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${Math.round((d.orders / maxDecorOrders) * 100)}%`,
                            height: '100%',
                            background: 'var(--gradient-gold)'
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="ivory-card" style={{ padding: '1.35rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.85rem' }}>
                <Utensils size={19} color="#B08D57" />
                <h2 style={{ fontSize: '1.2rem' }}>Most-Ordered Catering Dishes</h2>
              </div>
              {topCatering.length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                  No catering dish selections yet. Popular food items &amp; categories rank here to
                  guide menu planning and bulk purchasing.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: '0.8rem' }}>
                  {topCatering.slice(0, 10).map((c, idx) => (
                    <div key={c.name}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', marginBottom: '0.25rem' }}>
                        <span>
                          <strong>#{idx + 1} {c.name}</strong> ({c.category})
                        </span>
                        <span style={{ fontWeight: 700, color: 'var(--accent-gold-dark)' }}>
                          {c.orders} order(s) · {c.totalGuestsServed} guests
                        </span>
                      </div>
                      <div style={{ height: 8, borderRadius: 999, background: 'var(--bg-ivory)', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${Math.round((c.orders / maxDishOrders) * 100)}%`,
                            height: '100%',
                            background: 'var(--gradient-gold)'
                          }}
                        />
                      </div>
                    </div>
                  ))}

                  {topCategories.length > 0 && (
                    <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-sand)' }}>
                      <strong style={{ fontSize: '0.84rem' }}>Popular Catering Categories:</strong>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.4rem' }}>
                        {topCategories.map((cat) => (
                          <span key={cat.category} className="filter-chip" style={{ cursor: 'default' }}>
                            {cat.category}: {cat.selections}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Edit Entire Website */}
        {tab === 'editor' && <AdminSiteEditor />}

        {/* TAB 5: Blocked Dates */}
        {tab === 'calendar' && (
          <div className="ivory-card" style={{ padding: '1.35rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Block Unavailable Event Dates</h2>
            <form onSubmit={handleBlockDate} style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '1.25rem' }}>
              <input
                type="date"
                required
                value={blockDateInput}
                onChange={(e) => setBlockDateInput(e.target.value)}
                style={{ padding: '0.55rem 0.75rem', borderRadius: 10, border: '1px solid var(--border-sand)', background: 'var(--bg-ivory)' }}
              />
              <input
                type="text"
                value={blockReasonInput}
                onChange={(e) => setBlockReasonInput(e.target.value)}
                placeholder="Reason (e.g. Full Capacity)"
                style={{ flex: '1 1 220px', padding: '0.55rem 0.75rem', borderRadius: 10, border: '1px solid var(--border-sand)', background: 'var(--bg-ivory)' }}
              />
              <button type="submit" className="btn-gold btn-sm">Block Date</button>
            </form>

            {(!data?.blockedDates || data.blockedDates.length === 0) ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>No dates are currently blocked.</p>
            ) : (
              <div style={{ display: 'grid', gap: '0.55rem' }}>
                {data.blockedDates.map((d) => (
                  <div
                    key={d.date}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '0.65rem 0.9rem',
                      borderRadius: 10,
                      background: 'var(--bg-ivory)',
                      border: '1px solid var(--border-sand)'
                    }}
                  >
                    <span>
                      <strong>{d.date}</strong> — {d.reason}
                    </span>
                    <button type="button" onClick={() => handleUnblockDate(d.date)} className="btn-outline-gold btn-sm">
                      Unblock
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Audit Logs */}
        {tab === 'audit' && (
          <div className="ivory-card" style={{ padding: '1.35rem' }}>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>Security &amp; Activity Audit Logs</h2>
            <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.84rem' }}>
              {(data?.auditLogs || []).map((log) => (
                <div
                  key={log.id}
                  style={{
                    padding: '0.6rem 0.85rem',
                    borderRadius: 10,
                    background: 'var(--bg-ivory)',
                    border: '1px solid var(--border-sand)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    gap: '0.5rem'
                  }}
                >
                  <div>
                    <strong>{log.action}</strong> —{' '}
                    <span style={{ color: 'var(--text-muted)' }}>{JSON.stringify(log.details)}</span>
                  </div>
                  <span style={{ color: 'var(--text-warm-grey)', fontSize: '0.76rem' }}>
                    {new Date(log.timestamp).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
