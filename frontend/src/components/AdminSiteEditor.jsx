import { useState } from 'react';
import { Save, Plus, Trash2, CheckCircle2, AlertCircle, Building2, Sparkles, Utensils, Upload } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';
import { saveSiteConfigAdmin, uploadMediaAdmin } from '../services/api';

export function AdminSiteEditor() {
  const {
    siteBusinessInfo,
    siteModels,
    siteCateringSections,
    siteAdditionalFoodItems = [],
    cateringStaffSalary,
    siteEntrancePhotos,
    siteEntranceVideos,
    siteStageVideos,
    refreshSiteConfig
  } = usePlatform();

  const [biz, setBiz] = useState(() => JSON.parse(JSON.stringify(siteBusinessInfo)));
  const [models, setModels] = useState(() => JSON.parse(JSON.stringify(siteModels)));
  const [catering, setCatering] = useState(() => JSON.parse(JSON.stringify(siteCateringSections)));
  const [additionalItems, setAdditionalItems] = useState(() => JSON.parse(JSON.stringify(siteAdditionalFoodItems)));
  const [newAdditionalItem, setNewAdditionalItem] = useState('');
  const [staffSalary, setStaffSalary] = useState(cateringStaffSalary);
  const [entrancePhotos, setEntrancePhotos] = useState(() => JSON.parse(JSON.stringify(siteEntrancePhotos)));
  const [entranceVideos, setEntranceVideos] = useState(() => JSON.parse(JSON.stringify(siteEntranceVideos)));
  const [stageVideos, setStageVideos] = useState(() => JSON.parse(JSON.stringify(siteStageVideos)));

  const [activeSubTab, setActiveSubTab] = useState('business'); // 'business' | 'decor' | 'catering'
  const [selectedCatSecId, setSelectedCatSecId] = useState(catering[0]?.id || '');

  // New Email / Instagram / Model / Dish inputs
  const [newEmail, setNewEmail] = useState('');
  const [newIgLabel, setNewIgLabel] = useState('');
  const [newIgUrl, setNewIgUrl] = useState('');
  const [newModel, setNewModel] = useState({
    modelNo: '',
    title: '',
    price: 20000,
    category: 'Wedding Stage',
    image: '/images/models/model-01.jpeg',
    notes: ''
  });
  const [newVegDish, setNewVegDish] = useState('');
  const [newNonVegDish, setNewNonVegDish] = useState('');

  const [newEntrancePhoto, setNewEntrancePhoto] = useState({ title: '', category: 'Entrance Decor', image: '', subtitle: '' });
  const [newEntranceVideo, setNewEntranceVideo] = useState({ title: '', description: '', src: '' });
  const [newStageVideo, setNewStageVideo] = useState({ title: '', description: '', src: '', modelId: models[0]?.id || 'jsd-001' });
  const [uploadingField, setUploadingField] = useState('');

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleFileUpload = async (file, fieldKey, onSuccessUrl) => {
    if (!file) return;
    setUploadingField(fieldKey);
    setErrorMsg('');
    try {
      const url = await uploadMediaAdmin(file);
      onSuccessUrl(url);
      setStatusMsg(`Uploaded ${file.name} — click "Save All Website Changes" to publish.`);
    } catch (err) {
      setErrorMsg(err.message || 'Upload failed.');
    } finally {
      setUploadingField('');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.52rem 0.75rem',
    borderRadius: '8px',
    border: '1px solid var(--border-sand)',
    background: 'var(--bg-ivory)',
    fontSize: '0.86rem'
  };

  const handleSaveAll = async () => {
    setSaving(true);
    setStatusMsg('');
    setErrorMsg('');
    try {
      await saveSiteConfigAdmin({
        businessInfo: biz,
        decorationModels: models,
        cateringSections: catering,
        additionalFoodItems: additionalItems,
        cateringStaffSalary: Number(staffSalary || 1000),
        entrancePhotos,
        entranceVideos,
        stageVideos
      });
      await refreshSiteConfig();
      setStatusMsg('All website changes saved and published live!');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to save website changes.');
    } finally {
      setSaving(false);
    }
  };

  const activeCatSection = catering.find((s) => s.id === selectedCatSecId) || catering[0];

  const updateCatSection = (secId, updater) => {
    setCatering((prev) => prev.map((s) => (s.id === secId ? updater(s) : s)));
  };

  return (
    <div className="ivory-card" style={{ padding: '1.35rem', display: 'grid', gap: '1.25rem' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem' }}>Edit Entire Website Content</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Add, edit, or delete business details, location, phone numbers, decoration prices, and catering menus.
          </p>
        </div>
        <button type="button" onClick={handleSaveAll} disabled={saving} className="btn-gold btn-sm">
          <Save size={15} />
          {saving ? 'Saving Changes...' : 'Save All Website Changes'}
        </button>
      </div>

      {statusMsg && (
        <div style={{ padding: '0.7rem 1rem', borderRadius: 10, background: 'rgba(176,141,87,0.16)', border: '1px solid var(--border-gold)', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle2 size={17} color="#B08D57" />
          <span>{statusMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div style={{ padding: '0.7rem 1rem', borderRadius: 10, background: 'rgba(167,123,101,0.16)', border: '1px solid var(--accent-rose)', fontSize: '0.86rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <AlertCircle size={17} color="#A77B65" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Sub-Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => setActiveSubTab('business')}
          className={`filter-chip ${activeSubTab === 'business' ? 'active' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Building2 size={15} />
          Business, Location &amp; Contact
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('decor')}
          className={`filter-chip ${activeSubTab === 'decor' ? 'active' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Sparkles size={15} />
          Decorations &amp; Prices ({models.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('catering')}
          className={`filter-chip ${activeSubTab === 'catering' ? 'active' : ''}`}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <Utensils size={15} />
          Catering Menu &amp; Salary
        </button>
      </div>

      {/* SUB-TAB 1: Business, Location, Phone, Emails, Instagram */}
      {activeSubTab === 'business' && (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '0.85rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Business Name</label>
              <input
                style={inputStyle}
                value={biz.name}
                onChange={(e) => setBiz((b) => ({ ...b, name: e.target.value }))}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Tagline</label>
              <input
                style={inputStyle}
                value={biz.tagline}
                onChange={(e) => setBiz((b) => ({ ...b, tagline: e.target.value }))}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Owner Name</label>
              <input
                style={inputStyle}
                value={biz.leadership.owner}
                onChange={(e) => setBiz((b) => ({ ...b, leadership: { ...b.leadership, owner: e.target.value } }))}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Co-Owner Name</label>
              <input
                style={inputStyle}
                value={biz.leadership.coOwner}
                onChange={(e) => setBiz((b) => ({ ...b, leadership: { ...b.leadership, coOwner: e.target.value } }))}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Primary Mobile / WhatsApp</label>
              <input
                style={inputStyle}
                value={biz.contact.primaryPhone}
                onChange={(e) =>
                  setBiz((b) => ({
                    ...b,
                    contact: { ...b.contact, primaryPhone: e.target.value, whatsappNumber: `91${e.target.value.replace(/\D/g, '').slice(-10)}` }
                  }))
                }
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Secondary Mobile</label>
              <input
                style={inputStyle}
                value={biz.contact.secondaryPhone}
                onChange={(e) => setBiz((b) => ({ ...b, contact: { ...b.contact, secondaryPhone: e.target.value } }))}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Full Location / Address</label>
            <input
              style={inputStyle}
              value={biz.contact.address}
              onChange={(e) => setBiz((b) => ({ ...b, contact: { ...b.contact, address: e.target.value } }))}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 600, marginBottom: 4 }}>Google Maps Link</label>
            <input
              style={inputStyle}
              value={biz.contact.mapsUrl}
              onChange={(e) => setBiz((b) => ({ ...b, contact: { ...b.contact, mapsUrl: e.target.value } }))}
            />
          </div>

          {/* Emails List (Add / Delete) */}
          <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-sand)' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.5rem' }}>Email Addresses</strong>
            <div style={{ display: 'grid', gap: '0.4rem', marginBottom: '0.6rem' }}>
              {(biz.contact.emails || []).map((em, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '0.4rem' }}>
                  <input
                    style={inputStyle}
                    value={em}
                    onChange={(e) => {
                      const next = [...biz.contact.emails];
                      next[idx] = e.target.value;
                      setBiz((b) => ({ ...b, contact: { ...b.contact, emails: next } }));
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBiz((b) => ({
                        ...b,
                        contact: { ...b.contact, emails: b.contact.emails.filter((_, i) => i !== idx) }
                      }))
                    }
                    className="btn-outline-gold btn-sm"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <input
                style={inputStyle}
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                placeholder="Add new email address..."
              />
              <button
                type="button"
                onClick={() => {
                  if (!newEmail.trim()) return;
                  setBiz((b) => ({
                    ...b,
                    contact: { ...b.contact, emails: [...(b.contact.emails || []), newEmail.trim()] }
                  }));
                  setNewEmail('');
                }}
                className="btn-gold btn-sm"
              >
                <Plus size={14} /> Add
              </button>
            </div>
          </div>

          {/* Instagram Links (Add / Delete) */}
          <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-sand)' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.5rem' }}>Instagram Links</strong>
            <div style={{ display: 'grid', gap: '0.45rem', marginBottom: '0.6rem' }}>
              {(biz.contact.instagrams || []).map((ig, idx) => (
                <div key={idx} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '0.4rem' }}>
                  <input
                    style={inputStyle}
                    value={ig.label}
                    onChange={(e) => {
                      const next = [...biz.contact.instagrams];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setBiz((b) => ({ ...b, contact: { ...b.contact, instagrams: next } }));
                    }}
                  />
                  <input
                    style={inputStyle}
                    value={ig.url}
                    onChange={(e) => {
                      const next = [...biz.contact.instagrams];
                      next[idx] = { ...next[idx], url: e.target.value };
                      setBiz((b) => ({ ...b, contact: { ...b.contact, instagrams: next } }));
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setBiz((b) => ({
                        ...b,
                        contact: { ...b.contact, instagrams: b.contact.instagrams.filter((_, i) => i !== idx) }
                      }))
                    }
                    className="btn-outline-gold btn-sm"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.45rem' }}>
              <input style={inputStyle} value={newIgLabel} onChange={(e) => setNewIgLabel(e.target.value)} placeholder="Label (e.g. @jayavel_dpi)" />
              <input style={inputStyle} value={newIgUrl} onChange={(e) => setNewIgUrl(e.target.value)} placeholder="https://instagram.com/..." />
              <button
                type="button"
                onClick={() => {
                  if (!newIgLabel.trim() || !newIgUrl.trim()) return;
                  setBiz((b) => ({
                    ...b,
                    contact: { ...b.contact, instagrams: [...(b.contact.instagrams || []), { label: newIgLabel.trim(), url: newIgUrl.trim() }] }
                  }));
                  setNewIgLabel('');
                  setNewIgUrl('');
                }}
                className="btn-gold btn-sm"
              >
                <Plus size={14} /> Add Instagram
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: Decoration Models & Prices (Add / Edit / Delete) */}
      {activeSubTab === 'decor' && (
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-gold)' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.5rem' }}>Add New Decoration Model</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.5rem' }}>
              <input style={inputStyle} placeholder="Model No (e.g. JSD - 033)" value={newModel.modelNo} onChange={(e) => setNewModel((m) => ({ ...m, modelNo: e.target.value }))} />
              <input style={inputStyle} placeholder="Stage Title" value={newModel.title} onChange={(e) => setNewModel((m) => ({ ...m, title: e.target.value }))} />
              <input type="number" style={inputStyle} placeholder="Price (₹)" value={newModel.price} onChange={(e) => setNewModel((m) => ({ ...m, price: Number(e.target.value) || 0 }))} />
              <input style={inputStyle} placeholder="Category" value={newModel.category} onChange={(e) => setNewModel((m) => ({ ...m, category: e.target.value }))} />
              <label
                className="btn-outline-gold btn-sm"
                style={{ cursor: 'pointer', justifyContent: 'center' }}
              >
                <Upload size={14} />
                {uploadingField === 'model' ? 'Uploading...' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    handleFileUpload(e.target.files?.[0], 'model', (url) =>
                      setNewModel((m) => ({ ...m, image: url }))
                    )
                  }
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!newModel.modelNo.trim() || !newModel.title.trim()) return;
                  const priceNum = Number(newModel.price || 0);
                  const created = {
                    id: `jsd-custom-${Date.now()}`,
                    modelNo: newModel.modelNo.trim(),
                    title: newModel.title.trim(),
                    price: priceNum,
                    priceLabel: `₹${priceNum.toLocaleString('en-IN')}`,
                    priceType: 'Package Price',
                    category: newModel.category.trim() || 'Wedding Stage',
                    image: newModel.image || '/images/models/model-01.jpeg',
                    width: 1280,
                    height: 720,
                    includes: ['Floral Decoration', 'Stage Lighting', 'Sofa Setup'],
                    addOns: ['LED Screen', 'Extra Flowers'],
                    notes: newModel.notes || 'Added via Admin Dashboard'
                  };
                  setModels((prev) => [created, ...prev]);
                  setNewModel({ modelNo: '', title: '', price: 20000, category: 'Wedding Stage', image: '/images/models/model-01.jpeg', notes: '' });
                }}
                className="btn-gold btn-sm"
              >
                <Plus size={14} /> Add Model
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.55rem', maxHeight: '460px', overflowY: 'auto' }}>
            {models.map((m, idx) => (
              <div
                key={m.id}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '0.45rem',
                  alignItems: 'center',
                  padding: '0.6rem',
                  borderRadius: 10,
                  background: 'var(--bg-ivory)',
                  border: '1px solid var(--border-sand)'
                }}
              >
                <input
                  style={inputStyle}
                  value={m.modelNo}
                  onChange={(e) => {
                    const next = [...models];
                    next[idx] = { ...next[idx], modelNo: e.target.value };
                    setModels(next);
                  }}
                />
                <input
                  style={inputStyle}
                  value={m.title}
                  onChange={(e) => {
                    const next = [...models];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setModels(next);
                  }}
                />
                <input
                  type="number"
                  style={inputStyle}
                  value={m.price}
                  onChange={(e) => {
                    const p = Number(e.target.value) || 0;
                    const next = [...models];
                    next[idx] = { ...next[idx], price: p, priceLabel: `₹${p.toLocaleString('en-IN')}` };
                    setModels(next);
                  }}
                />
                <button
                  type="button"
                  onClick={() => setModels((prev) => prev.filter((item) => item.id !== m.id))}
                  className="btn-outline-gold btn-sm"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            ))}
          </div>

          {/* Entrance Photos (Add / Delete) */}
          <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-gold)' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.5rem' }}>
              Entrance Photos ({entrancePhotos.length})
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <input style={inputStyle} placeholder="Entrance Photo Title" value={newEntrancePhoto.title} onChange={(e) => setNewEntrancePhoto((p) => ({ ...p, title: e.target.value }))} />
              <input style={inputStyle} placeholder="Category" value={newEntrancePhoto.category} onChange={(e) => setNewEntrancePhoto((p) => ({ ...p, category: e.target.value }))} />
              <label className="btn-outline-gold btn-sm" style={{ cursor: 'pointer', justifyContent: 'center' }}>
                <Upload size={14} />
                {uploadingField === 'ent-photo' ? 'Uploading...' : newEntrancePhoto.image ? 'Photo Ready' : 'Upload Photo'}
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    handleFileUpload(e.target.files?.[0], 'ent-photo', (url) =>
                      setNewEntrancePhoto((p) => ({ ...p, image: url }))
                    )
                  }
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!newEntrancePhoto.title.trim() || !newEntrancePhoto.image) return;
                  setEntrancePhotos((prev) => [
                    {
                      id: `ent-photo-${Date.now()}`,
                      title: newEntrancePhoto.title.trim(),
                      subtitle: newEntrancePhoto.subtitle || 'Added via Admin Dashboard',
                      image: newEntrancePhoto.image,
                      width: 1024,
                      height: 770,
                      category: newEntrancePhoto.category || 'Entrance Decor'
                    },
                    ...prev
                  ]);
                  setNewEntrancePhoto({ title: '', category: 'Entrance Decor', image: '', subtitle: '' });
                }}
                className="btn-gold btn-sm"
              >
                <Plus size={14} /> Add Entrance Photo
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {entrancePhotos.map((ep) => (
                <span key={ep.id} className="filter-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  {ep.title}
                  <button type="button" onClick={() => setEntrancePhotos((prev) => prev.filter((x) => x.id !== ep.id))} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 0 }}>
                    <Trash2 size={13} color="#A77B65" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Entrance Videos (Add / Delete) */}
          <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-gold)' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.5rem' }}>
              Entrance Videos ({entranceVideos.length})
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <input style={inputStyle} placeholder="Video Title" value={newEntranceVideo.title} onChange={(e) => setNewEntranceVideo((v) => ({ ...v, title: e.target.value }))} />
              <input style={inputStyle} placeholder="Description" value={newEntranceVideo.description} onChange={(e) => setNewEntranceVideo((v) => ({ ...v, description: e.target.value }))} />
              <label className="btn-outline-gold btn-sm" style={{ cursor: 'pointer', justifyContent: 'center' }}>
                <Upload size={14} />
                {uploadingField === 'ent-vid' ? 'Uploading...' : newEntranceVideo.src ? 'Video Ready' : 'Upload Video'}
                <input
                  type="file"
                  accept="video/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    handleFileUpload(e.target.files?.[0], 'ent-vid', (url) =>
                      setNewEntranceVideo((v) => ({ ...v, src: url }))
                    )
                  }
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!newEntranceVideo.title.trim() || !newEntranceVideo.src) return;
                  setEntranceVideos((prev) => [
                    {
                      id: `ent-vid-${Date.now()}`,
                      title: newEntranceVideo.title.trim(),
                      description: newEntranceVideo.description || 'Added via Admin Dashboard',
                      src: newEntranceVideo.src,
                      poster: '/images/entrance/entrance-2-welcome-corridor.jpg'
                    },
                    ...prev
                  ]);
                  setNewEntranceVideo({ title: '', description: '', src: '' });
                }}
                className="btn-gold btn-sm"
              >
                <Plus size={14} /> Add Entrance Video
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {entranceVideos.map((ev) => (
                <span key={ev.id} className="filter-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  {ev.title}
                  <button type="button" onClick={() => setEntranceVideos((prev) => prev.filter((x) => x.id !== ev.id))} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 0 }}>
                    <Trash2 size={13} color="#A77B65" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Stage Decoration Videos (Add / Delete) */}
          <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-gold)' }}>
            <strong style={{ fontSize: '0.88rem', display: 'block', marginBottom: '0.5rem' }}>
              Stage Decoration Videos ({stageVideos.length})
            </strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.45rem', marginBottom: '0.6rem' }}>
              <input style={inputStyle} placeholder="Stage Video Title" value={newStageVideo.title} onChange={(e) => setNewStageVideo((v) => ({ ...v, title: e.target.value }))} />
              <select style={inputStyle} value={newStageVideo.modelId} onChange={(e) => setNewStageVideo((v) => ({ ...v, modelId: e.target.value }))}>
                {models.map((m) => (
                  <option key={m.id} value={m.id}>{m.modelNo} ({m.priceLabel})</option>
                ))}
              </select>
              <label className="btn-outline-gold btn-sm" style={{ cursor: 'pointer', justifyContent: 'center' }}>
                <Upload size={14} />
                {uploadingField === 'stage-vid' ? 'Uploading...' : newStageVideo.src ? 'Video Ready' : 'Upload Video'}
                <input
                  type="file"
                  accept="video/*"
                  style={{ display: 'none' }}
                  onChange={(e) =>
                    handleFileUpload(e.target.files?.[0], 'stage-vid', (url) =>
                      setNewStageVideo((v) => ({ ...v, src: url }))
                    )
                  }
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!newStageVideo.title.trim() || !newStageVideo.src) return;
                  const linkedModel = models.find((m) => m.id === newStageVideo.modelId) || models[0];
                  setStageVideos((prev) => [
                    {
                      id: `stage-vid-${Date.now()}`,
                      title: newStageVideo.title.trim(),
                      description: newStageVideo.description || 'Added via Admin Dashboard',
                      src: newStageVideo.src,
                      model: linkedModel
                    },
                    ...prev
                  ]);
                  setNewStageVideo({ title: '', description: '', src: '', modelId: models[0]?.id || 'jsd-001' });
                }}
                className="btn-gold btn-sm"
              >
                <Plus size={14} /> Add Stage Video
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {stageVideos.map((sv) => (
                <span key={sv.id} className="filter-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  {sv.title}
                  <button type="button" onClick={() => setStageVideos((prev) => prev.filter((x) => x.id !== sv.id))} style={{ border: 'none', background: 'transparent', cursor: 'pointer', padding: 0 }}>
                    <Trash2 size={13} color="#A77B65" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: Catering Menu List & Staff Salary */}
      {activeSubTab === 'catering' && activeCatSection && (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {/* Additional Food Items (Included Across All Menus) */}
          <div className="ivory-card" style={{ padding: '1.1rem', background: 'var(--bg-ivory)', border: '1px solid var(--border-gold)' }}>
            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.45rem' }}>Additional Food Items (Across All Menus)</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
              Items here appear in every food menu section (e.g. Banana, Water Bottle, Payasam).
            </p>
            <div style={{ display: 'grid', gap: '0.45rem', marginBottom: '0.75rem' }}>
              {additionalItems.map((item, idx) => (
                <div key={item.id} style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
                  <input
                    className="form-input"
                    value={item.name}
                    onChange={(e) => {
                      const next = [...additionalItems];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setAdditionalItems(next);
                    }}
                    style={{ flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => setAdditionalItems((prev) => prev.filter((_, i) => i !== idx))}
                    className="btn-outline-gold btn-sm"
                    style={{ color: '#A33A3A', borderColor: '#A33A3A' }}
                    title="Delete additional item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <input
                className="form-input"
                placeholder="Add new additional item (e.g. Ice Cream / Beeda)..."
                value={newAdditionalItem}
                onChange={(e) => setNewAdditionalItem(e.target.value)}
                style={{ flex: '1 1 220px' }}
              />
              <button
                type="button"
                className="btn-gold btn-sm"
                onClick={() => {
                  const name = newAdditionalItem.trim();
                  if (!name) return;
                  setAdditionalItems((prev) => [
                    ...prev,
                    { id: `add-${Date.now()}`, name, tag: 'Additional' }
                  ]);
                  setNewAdditionalItem('');
                }}
              >
                <Plus size={14} />
                Add Item
              </button>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', padding: '0.85rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-gold)' }}>
            <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
              Catering Staff Salary per Person (₹):
            </label>
            <input
              type="number"
              style={{ ...inputStyle, width: 120 }}
              value={staffSalary}
              onChange={(e) => setStaffSalary(Number(e.target.value) || 0)}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {catering.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedCatSecId(sec.id)}
                className={`filter-chip ${activeCatSection.id === sec.id ? 'active' : ''}`}
              >
                {sec.title.replace(' (Separate Section)', '')}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '1rem' }}>
            {/* Veg Items */}
            <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-sand)' }}>
              <strong style={{ display: 'block', marginBottom: '0.5rem', color: '#2D6A35' }}>
                Veg Food ({activeCatSection.vegItems.length})
              </strong>
              <div style={{ display: 'grid', gap: '0.4rem', marginBottom: '0.6rem' }}>
                {activeCatSection.vegItems.map((item, idx) => (
                  <div key={item.id} style={{ display: 'flex', gap: '0.35rem' }}>
                    <input
                      style={inputStyle}
                      value={item.name}
                      onChange={(e) =>
                        updateCatSection(activeCatSection.id, (sec) => {
                          const next = [...sec.vegItems];
                          next[idx] = { ...next[idx], name: e.target.value };
                          return { ...sec, vegItems: next };
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateCatSection(activeCatSection.id, (sec) => ({
                          ...sec,
                          vegItems: sec.vegItems.filter((_, i) => i !== idx)
                        }))
                      }
                      className="btn-outline-gold btn-sm"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <input style={inputStyle} value={newVegDish} onChange={(e) => setNewVegDish(e.target.value)} placeholder="Add Veg dish..." />
                <button
                  type="button"
                  onClick={() => {
                    if (!newVegDish.trim()) return;
                    updateCatSection(activeCatSection.id, (sec) => ({
                      ...sec,
                      vegItems: [...sec.vegItems, { id: `veg-${Date.now()}`, name: newVegDish.trim(), tag: 'Veg' }]
                    }));
                    setNewVegDish('');
                  }}
                  className="btn-gold btn-sm"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Non-Veg Items */}
            <div style={{ padding: '0.9rem', borderRadius: 12, background: 'var(--bg-ivory)', border: '1px solid var(--border-sand)' }}>
              <strong style={{ display: 'block', marginBottom: '0.5rem', color: '#9B3834' }}>
                Non-Veg Food ({activeCatSection.nonVegItems.length})
              </strong>
              <div style={{ display: 'grid', gap: '0.4rem', marginBottom: '0.6rem' }}>
                {activeCatSection.nonVegItems.map((item, idx) => (
                  <div key={item.id} style={{ display: 'flex', gap: '0.35rem' }}>
                    <input
                      style={inputStyle}
                      value={item.name}
                      onChange={(e) =>
                        updateCatSection(activeCatSection.id, (sec) => {
                          const next = [...sec.nonVegItems];
                          next[idx] = { ...next[idx], name: e.target.value };
                          return { ...sec, nonVegItems: next };
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateCatSection(activeCatSection.id, (sec) => ({
                          ...sec,
                          nonVegItems: sec.nonVegItems.filter((_, i) => i !== idx)
                        }))
                      }
                      className="btn-outline-gold btn-sm"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <input style={inputStyle} value={newNonVegDish} onChange={(e) => setNewNonVegDish(e.target.value)} placeholder="Add Non-Veg dish..." />
                <button
                  type="button"
                  onClick={() => {
                    if (!newNonVegDish.trim()) return;
                    updateCatSection(activeCatSection.id, (sec) => ({
                      ...sec,
                      nonVegItems: [...sec.nonVegItems, { id: `nv-${Date.now()}`, name: newNonVegDish.trim(), tag: 'Non-Veg' }]
                    }));
                    setNewNonVegDish('');
                  }}
                  className="btn-gold btn-sm"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
