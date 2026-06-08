import { useState, useEffect } from 'react';
import { Lock, LogOut, Plus, Pencil, Trash2, Coffee, Cake, MessageSquare, Utensils } from 'lucide-react';
import { api } from '../services/api';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';

const TABS = [
  { id: 'cafes', label: 'Cafes', icon: Coffee },
  { id: 'desserts', label: 'Desserts', icon: Cake },
  { id: 'reviews', label: 'Reviews', icon: MessageSquare },
  { id: 'menus', label: 'Menus', icon: Utensils },
];

const EMPTY_CAFE = { name: '', location: '', address: '', opening_hours: '', rating: 4.0, category: '', image_url: '', avg_budget: 0 };
const EMPTY_DESSERT = { cafe_id: '', dessert_name: '', category: 'Cheesecake', price: 0, rating: 4.0, image_url: '' };
const EMPTY_REVIEW = { cafe_id: '', review_text: '', pros: '', cons: '', visit_date: '' };
const EMPTY_MENU = { cafe_id: '', menu_name: '', price: 0, category: 'Kopi' };

export default function AdminPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('adminToken'));
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('cafes');
  const [cafes, setCafes] = useState([]);
  const [desserts, setDesserts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(EMPTY_CAFE);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      setLoginError('');
      const res = await api.login(password);
      localStorage.setItem('adminToken', res.token);
      setIsLoggedIn(true);
    } catch (err) {
      setLoginError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsLoggedIn(false);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const [cafesData, dessertsData, reviewsData, menusData] = await Promise.all([
        api.getCafes(),
        api.getDesserts(),
        api.getReviews(),
        api.getMenus(),
      ]);
      setCafes(cafesData);
      setDesserts(dessertsData);
      setReviews(reviewsData);
      setMenus(menusData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn) fetchData();
  }, [isLoggedIn]);

  const getEmptyForm = () => {
    switch (activeTab) {
      case 'desserts': return EMPTY_DESSERT;
      case 'reviews': return EMPTY_REVIEW;
      case 'menus': return EMPTY_MENU;
      default: return EMPTY_CAFE;
    }
  };

  const openCreateForm = () => {
    setEditId(null);
    setFormData(getEmptyForm());
    setShowForm(true);
  };

  const openEditForm = (item) => {
    setEditId(item.id);
    if (activeTab === 'cafes') {
      setFormData({ ...item, category: (item.category || []).join(', ') });
    } else {
      setFormData({ ...item });
    }
    setShowForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { id: _id, created_at: _ca, cafes: _cafes, ...rest } = formData;
      let payload = { ...rest };
      if (activeTab === 'cafes') {
        payload.category = String(payload.category || '').split(',').map((c) => c.trim()).filter(Boolean);
        payload.rating = parseFloat(payload.rating);
        payload.avg_budget = parseInt(payload.avg_budget) || 0;
        if (editId) await api.updateCafe(editId, payload);
        else await api.createCafe(payload);
      } else if (activeTab === 'desserts') {
        payload.price = parseInt(payload.price);
        payload.rating = parseFloat(payload.rating);
        if (editId) await api.updateDessert(editId, payload);
        else await api.createDessert(payload);
      } else if (activeTab === 'reviews') {
        if (editId) await api.updateReview(editId, payload);
        else await api.createReview(payload);
      } else if (activeTab === 'menus') {
        payload.price = parseInt(payload.price);
        if (editId) await api.updateMenu(editId, payload);
        else await api.createMenu(payload);
      }
      setShowForm(false);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus data ini?')) return;
    try {
      if (activeTab === 'cafes') await api.deleteCafe(id);
      else if (activeTab === 'desserts') await api.deleteDessert(id);
      else if (activeTab === 'reviews') await api.deleteReview(id);
      else if (activeTab === 'menus') await api.deleteMenu(id);
      fetchData();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-8 card-shadow text-center">
          <Lock className="w-12 h-12 text-rose mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-rose-dark dark:text-soft-pink mb-2">Admin Login</h1>
          <p className="text-gray-500 text-sm mb-6">Masukkan password admin untuk mengelola data</p>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password admin"
              className="w-full px-4 py-3 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] mb-4 focus:outline-none focus:ring-2 focus:ring-rose/30"
            />
            {loginError && <p className="text-red-500 text-sm mb-4">{loginError}</p>}
            <button type="submit" className="w-full py-3 bg-rose text-white rounded-xl hover:bg-rose-dark transition-colors font-medium">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  const renderForm = () => {
    if (!showForm) return null;

    const fields = {
      cafes: [
        { name: 'name', label: 'Nama Cafe', type: 'text' },
        { name: 'location', label: 'Lokasi', type: 'text' },
        { name: 'address', label: 'Alamat', type: 'text' },
        { name: 'opening_hours', label: 'Jam Operasional', type: 'text' },
        { name: 'rating', label: 'Rating', type: 'number', step: '0.1' },
        { name: 'avg_budget', label: 'Budget Rata-rata', type: 'number' },
        { name: 'category', label: 'Kategori (pisahkan koma)', type: 'text' },
        { name: 'image_url', label: 'URL Foto Cafe', type: 'url' },
      ],
      desserts: [
        { name: 'cafe_id', label: 'Cafe ID', type: 'text' },
        { name: 'dessert_name', label: 'Nama Dessert', type: 'text' },
        { name: 'category', label: 'Kategori', type: 'text' },
        { name: 'price', label: 'Harga', type: 'number' },
        { name: 'rating', label: 'Rating', type: 'number', step: '0.1' },
        { name: 'image_url', label: 'URL Foto Dessert', type: 'url' },
      ],
      reviews: [
        { name: 'cafe_id', label: 'Cafe ID', type: 'text' },
        { name: 'review_text', label: 'Review', type: 'textarea' },
        { name: 'pros', label: 'Kelebihan', type: 'textarea' },
        { name: 'cons', label: 'Kekurangan', type: 'textarea' },
        { name: 'visit_date', label: 'Tanggal Kunjungan', type: 'date' },
      ],
      menus: [
        { name: 'cafe_id', label: 'Cafe ID', type: 'text' },
        { name: 'menu_name', label: 'Nama Menu', type: 'text' },
        { name: 'price', label: 'Harga', type: 'number' },
        { name: 'category', label: 'Kategori', type: 'text' },
      ],
    };

    return (
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto card-shadow animate-fade-in">
          <h3 className="text-lg font-bold text-rose-dark dark:text-soft-pink mb-4">
            {editId ? 'Edit' : 'Tambah'} {activeTab}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            {(fields[activeTab] || []).map((field) => (
              <div key={field.name}>
                <label className="text-sm text-gray-500 mb-1 block">{field.label}</label>
                {field.name === 'cafe_id' ? (
                  <select
                    name="cafe_id"
                    value={formData.cafe_id || ''}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
                  >
                    <option value="">Pilih Cafe</option>
                    {cafes.map((c) => (
                      <option key={c.id} value={c.id}>{c.name} — {c.location}</option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    name={field.name}
                    value={formData[field.name] || ''}
                    onChange={handleFormChange}
                    rows={3}
                    className="w-full px-3 py-2 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30 resize-none"
                  />
                ) : (
                  <input
                    type={field.type}
                    name={field.name}
                    value={formData[field.name] ?? ''}
                    onChange={handleFormChange}
                    step={field.step}
                    className="w-full px-3 py-2 rounded-xl border border-soft-pink/50 dark:border-rose/20 bg-cream dark:bg-[#1a1218] focus:outline-none focus:ring-2 focus:ring-rose/30"
                  />
                )}
              </div>
            ))}
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 py-2.5 bg-rose text-white rounded-xl hover:bg-rose-dark font-medium">
                Simpan
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2.5 bg-gray-200 dark:bg-gray-700 rounded-xl font-medium">
                Batal
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  const getTabData = () => {
    switch (activeTab) {
      case 'cafes': return cafes;
      case 'desserts': return desserts;
      case 'menus': return menus;
      default: return reviews;
    }
  };

  const renderTable = () => {
    const data = getTabData();
    if (data.length === 0) return <p className="text-gray-500 text-center py-8">Belum ada data</p>;

    const getLabel = (item) => {
      if (activeTab === 'cafes') return item.name;
      if (activeTab === 'desserts') return item.dessert_name;
      if (activeTab === 'menus') return item.menu_name;
      return `${item.review_text?.slice(0, 50)}...`;
    };

    return (
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-cream dark:bg-[#1a1218] rounded-xl p-4">
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 dark:text-white truncate">{getLabel(item)}</p>
              {activeTab === 'cafes' && (
                <p className="text-sm text-gray-500">{item.location} · ⭐ {item.rating}</p>
              )}
              {activeTab === 'desserts' && (
                <p className="text-sm text-gray-500">{item.category} · Rp{item.price?.toLocaleString('id-ID')}</p>
              )}
              {activeTab === 'menus' && (
                <p className="text-sm text-gray-500">{item.cafes?.name || 'Cafe'} · Rp{item.price?.toLocaleString('id-ID')}</p>
              )}
              {activeTab === 'reviews' && (
                <p className="text-sm text-gray-500">{item.cafes?.name || 'Cafe'}</p>
              )}
            </div>
            <div className="flex gap-2 ml-4">
              <button onClick={() => openEditForm(item)} className="p-2 rounded-lg hover:bg-pastel-pink/50 text-rose">
                <Pencil className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-100 text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-rose-dark dark:text-soft-pink">Admin Dashboard</h1>
        <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 text-sm font-medium">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setActiveTab(id); setShowForm(false); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeTab === id
                ? 'bg-rose text-white'
                : 'bg-white dark:bg-[#2d1f2b] text-gray-600 dark:text-gray-300 card-shadow'
            }`}
          >
            <Icon className="w-4 h-4" /> {label}
          </button>
        ))}
      </div>

      <div className="bg-white dark:bg-[#2d1f2b] rounded-2xl p-6 card-shadow">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white capitalize">{activeTab}</h2>
          <button onClick={openCreateForm} className="flex items-center gap-2 px-4 py-2 bg-rose text-white rounded-xl hover:bg-rose-dark text-sm font-medium">
            <Plus className="w-4 h-4" /> Tambah
          </button>
        </div>

        {loading && <Loading />}
        {error && <ErrorState message={error} onRetry={fetchData} />}
        {!loading && !error && renderTable()}
      </div>

      {renderForm()}
    </div>
  );
}
