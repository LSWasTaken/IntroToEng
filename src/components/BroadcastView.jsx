import React, { useState } from 'react';
import { Send, Eye, Edit2, BarChart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import '../styles/Forms.css';

const BroadcastView = () => {
    const { addAnnouncement, isOffline } = useApp();
    const [mode, setMode] = useState('edit'); // 'edit', 'preview', 'success'
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        target: 'All Members',
        priority: 'informational',
        tags: []
    });

    const availableTags = ['#Enrollment', '#Suspension', '#Event', '#Deadline', '#Sports'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isOffline) {
            alert("You are offline. Cannot broadcast.");
            return;
        }
        addAnnouncement({
            title: formData.title,
            summary: formData.content.substring(0, 100) + '...',
            content: formData.content,
            priority: formData.priority,
            tags: formData.tags,
            source: "Org Leader (You)"
        });
        setMode('success');
    };

    const toggleTag = (tag) => {
        setFormData(prev => {
            if (prev.tags.includes(tag)) {
                return { ...prev, tags: prev.tags.filter(t => t !== tag) };
            }
            return { ...prev, tags: [...prev.tags, tag] };
        });
    };

    if (mode === 'success') {
        return (
            <div className="dashboard-container" style={{ textAlign: 'center', paddingTop: '60px' }}>
                <div style={{ background: '#E8F5E9', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <Send size={40} color="green" />
                </div>
                <h2 className="section-title">Broadcast Sent!</h2>
                <p style={{ color: '#666', marginBottom: '30px' }}>Your announcement has been pushed to <strong>3,421</strong> students.</p>

                <div style={{ background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', textAlign: 'left' }}>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BarChart size={16} /> Early Analytics</h4>
                    <div style={{ marginTop: '10px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                            <span>Delivered</span>
                            <span>100%</span>
                        </div>
                        <div style={{ height: '6px', background: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: '100%', height: '100%', background: 'green' }}></div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px', marginTop: '12px' }}>
                            <span>Opened</span>
                            <span>5% (Just now)</span>
                        </div>
                        <div style={{ height: '6px', background: '#eee', borderRadius: '4px', overflow: 'hidden' }}>
                            <div style={{ width: '5%', height: '100%', background: 'orange' }}></div>
                        </div>
                    </div>
                </div>

                <button className="btn-primary" style={{ marginTop: '30px' }} onClick={() => {
                    setMode('edit');
                    setFormData({ title: '', content: '', target: 'All Members', priority: 'informational', tags: [] });
                }}>
                    Send Another
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            <div className="header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 className="section-title" style={{ marginBottom: 0 }}>Broadcast</h2>
                <div className="mode-toggle" style={{ background: '#f0f0f0', padding: '4px', borderRadius: '20px', display: 'flex' }}>
                    <button
                        onClick={() => setMode('edit')}
                        style={{ padding: '6px 12px', borderRadius: '16px', background: mode === 'edit' ? 'white' : 'transparent', fontWeight: mode === 'edit' ? 'bold' : 'normal', boxShadow: mode === 'edit' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontSize: '12px', display: 'flex', gap: '4px', alignItems: 'center' }}
                    >
                        <Edit2 size={12} /> Edit
                    </button>
                    <button
                        onClick={() => setMode('preview')}
                        style={{ padding: '6px 12px', borderRadius: '16px', background: mode === 'preview' ? 'white' : 'transparent', fontWeight: mode === 'preview' ? 'bold' : 'normal', boxShadow: mode === 'preview' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontSize: '12px', display: 'flex', gap: '4px', alignItems: 'center' }}
                    >
                        <Eye size={12} /> Preview
                    </button>
                </div>
            </div>

            {mode === 'edit' ? (
                <form onSubmit={handleSubmit}>
                    {isOffline && (
                        <div style={{ background: '#ffebee', color: '#c62828', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '12px' }}>
                            ⚠ You are offline. Broadcasts will be queued.
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">Headline</label>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="e.g., General Assembly"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Details</label>
                        <textarea
                            className="form-textarea"
                            placeholder="Write your announcement here..."
                            value={formData.content}
                            onChange={e => setFormData({ ...formData, content: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Tags</label>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                            {availableTags.map(tag => (
                                <button
                                    key={tag}
                                    type="button"
                                    onClick={() => toggleTag(tag)}
                                    style={{
                                        padding: '6px 12px',
                                        borderRadius: '16px',
                                        fontSize: '12px',
                                        background: formData.tags.includes(tag) ? 'var(--ust-gold)' : '#f0f0f0',
                                        color: formData.tags.includes(tag) ? 'black' : '#666',
                                        border: 'none'
                                    }}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Priority Level</label>
                        <select
                            className="form-select"
                            value={formData.priority}
                            onChange={e => setFormData({ ...formData, priority: e.target.value })}
                        >
                            <option value="informational">General (Normal)</option>
                            <option value="important">Important (Deadlines/Grades)</option>
                            <option value="critical" style={{ color: 'red', fontWeight: 'bold' }}>Urgent (Safety/Suspension)</option>
                        </select>
                    </div>

                    <button className="btn-primary" disabled={isOffline} style={{ opacity: isOffline ? 0.5 : 1 }}>
                        <Send size={20} />
                        {isOffline ? 'Offline' : 'Broadcast Now'}
                    </button>
                </form>
            ) : (
                <div className="preview-container">
                    <div style={{ textAlign: 'center', marginBottom: '16px', color: '#888', fontSize: '12px' }}>
                        This is how students will see your post.
                    </div>
                    {/* Reusing card styles roughly */}
                    <div className={`announcement-card ${formData.priority === 'critical' ? 'urgent' : ''}`}>
                        <div className="card-header">
                            <h3 className="card-title">{formData.title || "No Title"}</h3>
                            {formData.priority === 'critical' && <span style={{ fontSize: '10px', background: 'red', color: 'white', padding: '2px 4px', borderRadius: '4px' }}>URGENT</span>}
                        </div>
                        <p className="text-summary">{formData.content || "No content..."}</p>
                        {formData.tags.length > 0 && (
                            <div className="tags-row" style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
                                {formData.tags.map(t => <span key={t} style={{ fontSize: '10px', background: '#eee', padding: '2px 6px', borderRadius: '10px' }}>{t}</span>)}
                            </div>
                        )}
                        <div className="card-footer" style={{ marginTop: '12px' }}>
                            <span className="source-info">Org Leader (You)</span>
                            <span className="timestamp">Just now</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BroadcastView;
