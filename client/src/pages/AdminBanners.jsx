import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, Eye, EyeOff, Save, X } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const AdminBanners = () => {
    const [banners, setBanners] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editingBanner, setEditingBanner] = useState(null);
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        title: '',
        subtitle: '',
        image: '',
        link: '/products',
        buttonText: 'Shop Now',
        backgroundColor: '#1e1b4b',
        textColor: '#ffffff',
        order: 0
    });

    useEffect(() => {
        if (user?.isAdmin) {
            fetchBanners();
        }
    }, [user]);

    const fetchBanners = async () => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            const { data } = await axios.get('/api/banners/all', config);
            setBanners(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching banners:', error);
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                    'Content-Type': 'application/json'
                }
            };

            if (editingBanner) {
                await axios.put(`/api/banners/${editingBanner._id}`, formData, config);
            } else {
                await axios.post('/api/banners', formData, config);
            }

            fetchBanners();
            resetForm();
        } catch (error) {
            console.error('Error saving banner:', error);
            alert('Failed to save banner');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this banner?')) return;

        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.delete(`/api/banners/${id}`, config);
            fetchBanners();
        } catch (error) {
            console.error('Error deleting banner:', error);
            alert('Failed to delete banner');
        }
    };

    const handleToggle = async (id) => {
        try {
            const config = {
                headers: { Authorization: `Bearer ${user.token}` }
            };
            await axios.patch(`/api/banners/${id}/toggle`, {}, config);
            fetchBanners();
        } catch (error) {
            console.error('Error toggling banner:', error);
        }
    };

    const handleEdit = (banner) => {
        setEditingBanner(banner);
        setFormData({
            title: banner.title,
            subtitle: banner.subtitle || '',
            image: banner.image,
            link: banner.link,
            buttonText: banner.buttonText,
            backgroundColor: banner.backgroundColor,
            textColor: banner.textColor,
            order: banner.order
        });
        setShowForm(true);
    };

    const resetForm = () => {
        setFormData({
            title: '',
            subtitle: '',
            image: '',
            link: '/products',
            buttonText: 'Shop Now',
            backgroundColor: '#1e1b4b',
            textColor: '#ffffff',
            order: 0
        });
        setEditingBanner(null);
        setShowForm(false);
    };

    if (!user?.isAdmin) {
        return (
            <div style={container}>
                <h2>Access Denied</h2>
                <p>You don't have permission to access this page.</p>
            </div>
        );
    }

    return (
        <div style={container}>
            <div style={header}>
                <h1 style={pageTitle}>Banner Management</h1>
                <button
                    style={addButton}
                    onClick={() => setShowForm(!showForm)}
                >
                    {showForm ? <X size={20} /> : <Plus size={20} />}
                    {showForm ? 'Cancel' : 'Add Banner'}
                </button>
            </div>

            {showForm && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={formContainer}
                    className="glass-effect"
                >
                    <h3 style={formTitle}>{editingBanner ? 'Edit Banner' : 'Create New Banner'}</h3>
                    <form onSubmit={handleSubmit} style={form}>
                        <div style={formGrid}>
                            <div style={formGroup}>
                                <label style={label}>Title *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    style={input}
                                    required
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Subtitle</label>
                                <input
                                    type="text"
                                    value={formData.subtitle}
                                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                                    style={input}
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Image URL *</label>
                                <input
                                    type="url"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    style={input}
                                    required
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Link</label>
                                <input
                                    type="text"
                                    value={formData.link}
                                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                    style={input}
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Button Text</label>
                                <input
                                    type="text"
                                    value={formData.buttonText}
                                    onChange={(e) => setFormData({ ...formData, buttonText: e.target.value })}
                                    style={input}
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Order</label>
                                <input
                                    type="number"
                                    value={formData.order}
                                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                                    style={input}
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Background Color</label>
                                <input
                                    type="color"
                                    value={formData.backgroundColor}
                                    onChange={(e) => setFormData({ ...formData, backgroundColor: e.target.value })}
                                    style={{ ...input, height: '50px' }}
                                />
                            </div>

                            <div style={formGroup}>
                                <label style={label}>Text Color</label>
                                <input
                                    type="color"
                                    value={formData.textColor}
                                    onChange={(e) => setFormData({ ...formData, textColor: e.target.value })}
                                    style={{ ...input, height: '50px' }}
                                />
                            </div>
                        </div>

                        <button type="submit" style={submitButton}>
                            <Save size={20} />
                            {editingBanner ? 'Update Banner' : 'Create Banner'}
                        </button>
                    </form>
                </motion.div>
            )}

            <div style={bannersGrid}>
                {loading ? (
                    <p>Loading banners...</p>
                ) : banners.length === 0 ? (
                    <p>No banners yet. Create your first one!</p>
                ) : (
                    banners.map((banner) => (
                        <motion.div
                            key={banner._id}
                            whileHover={{ y: -5 }}
                            style={bannerCard}
                            className="glass-effect"
                        >
                            <div style={bannerPreview}>
                                <img src={banner.image} alt={banner.title} style={previewImage} />
                                <div style={{
                                    ...statusBadge,
                                    background: banner.isActive ? '#10b981' : '#ef4444'
                                }}>
                                    {banner.isActive ? 'Active' : 'Inactive'}
                                </div>
                            </div>
                            <div style={bannerInfo}>
                                <h3 style={bannerTitle}>{banner.title}</h3>
                                {banner.subtitle && <p style={bannerSubtitle}>{banner.subtitle}</p>}
                                <div style={bannerMeta}>
                                    <span>Order: {banner.order}</span>
                                    <span>Link: {banner.link}</span>
                                </div>
                            </div>
                            <div style={bannerActions}>
                                <button
                                    style={actionButton}
                                    onClick={() => handleToggle(banner._id)}
                                    title={banner.isActive ? 'Deactivate' : 'Activate'}
                                >
                                    {banner.isActive ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                                <button
                                    style={actionButton}
                                    onClick={() => handleEdit(banner)}
                                >
                                    <Edit2 size={18} />
                                </button>
                                <button
                                    style={{ ...actionButton, color: '#ef4444' }}
                                    onClick={() => handleDelete(banner._id)}
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

// Styles
const container = {
    padding: '2rem',
    maxWidth: '1400px',
    margin: '0 auto',
    minHeight: '100vh'
};

const header = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
};

const pageTitle = {
    fontSize: '2.5rem',
    fontWeight: 900,
    color: 'white'
};

const addButton = {
    background: 'var(--primary)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    transition: '0.3s'
};

const formContainer = {
    padding: '2rem',
    borderRadius: '20px',
    marginBottom: '2rem'
};

const formTitle = {
    fontSize: '1.5rem',
    fontWeight: 800,
    marginBottom: '1.5rem',
    color: 'white'
};

const form = {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem'
};

const formGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '1.5rem'
};

const formGroup = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
};

const label = {
    fontSize: '0.9rem',
    fontWeight: 600,
    color: 'rgba(255,255,255,0.8)'
};

const input = {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)',
    color: 'white',
    fontSize: '1rem'
};

const submitButton = {
    background: 'var(--primary)',
    color: 'white',
    border: 'none',
    padding: '14px 28px',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    justifyContent: 'center',
    transition: '0.3s'
};

const bannersGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem'
};

const bannerCard = {
    borderRadius: '16px',
    overflow: 'hidden',
    transition: '0.3s'
};

const bannerPreview = {
    position: 'relative',
    height: '200px',
    overflow: 'hidden'
};

const previewImage = {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
};

const statusBadge = {
    position: 'absolute',
    top: '10px',
    right: '10px',
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: 700,
    color: 'white'
};

const bannerInfo = {
    padding: '1.5rem'
};

const bannerTitle = {
    fontSize: '1.2rem',
    fontWeight: 800,
    color: 'white',
    marginBottom: '0.5rem'
};

const bannerSubtitle = {
    fontSize: '0.9rem',
    color: 'rgba(255,255,255,0.6)',
    marginBottom: '1rem'
};

const bannerMeta = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontSize: '0.85rem',
    color: 'rgba(255,255,255,0.5)'
};

const bannerActions = {
    display: 'flex',
    gap: '1rem',
    padding: '1rem 1.5rem',
    borderTop: '1px solid rgba(255,255,255,0.1)'
};

const actionButton = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    color: 'white',
    padding: '10px',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: '0.3s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
};

export default AdminBanners;
