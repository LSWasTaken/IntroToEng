import React, { useState } from 'react';
import { Bell, AlertTriangle, Info, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getRelativeTime } from '../data/mockData';
import '../styles/NotificationCenter.css';

const NotificationCenter = () => {
    const { notifications, quietHours } = useApp();
    const [currentFilter, setCurrentFilter] = useState('all'); // all, critical, important
    const [pushEnabled, setPushEnabled] = useState(true);

    // Filter logic
    const filteredNotifs = notifications.filter(n => {
        if (currentFilter === 'all') return true;
        return n.type === currentFilter;
    });

    const getIcon = (type) => {
        switch (type) {
            case 'critical': return <AlertTriangle size={20} />;
            case 'important': return <AlertCircle size={20} />;
            default: return <Info size={20} />;
        }
    };

    return (
        <div className="dashboard-container">
            <div className="notif-header">
                <h2 className="section-title">Notifications</h2>
                <div className="push-toggle" onClick={() => setPushEnabled(!pushEnabled)}>
                    <span>{pushEnabled ? 'Push On' : 'Push Off'}</span>
                    <div className={`toggle-switch ${pushEnabled ? 'on' : ''}`}>
                        <div className="toggle-thumb" />
                    </div>
                </div>
            </div>

            {quietHours.enabled && (
                <div className="quiet-hours-banner">
                    <Clock size={16} />
                    <span>Quiet Hours Active ({quietHours.start} - {quietHours.end}). Only critical alerts will notify you.</span>
                </div>
            )}

            <div className="tabs">
                <button
                    className={`tab-btn ${currentFilter === 'all' ? 'active' : ''}`}
                    onClick={() => setCurrentFilter('all')}
                >
                    All
                </button>
                <button
                    className={`tab-btn ${currentFilter === 'critical' ? 'active' : ''}`}
                    onClick={() => setCurrentFilter('critical')}
                >
                    Critical
                </button>
                <button
                    className={`tab-btn ${currentFilter === 'important' ? 'active' : ''}`}
                    onClick={() => setCurrentFilter('important')}
                >
                    Important
                </button>
            </div>

            <div className="notif-list">
                {filteredNotifs.length === 0 ? (
                    <p className="empty-state-text">No notifications found.</p>
                ) : (
                    filteredNotifs.map(item => (
                        <div key={item.id} className="notif-item">
                            <div className={`notif-icon ${item.type}`}>
                                {getIcon(item.type)}
                            </div>
                            <div className="notif-content">
                                <div className="notif-top">
                                    <h4>{item.title}</h4>
                                    {!item.read && <span className="new-badge">New</span>}
                                </div>
                                <p>{item.message}</p>
                                <span className="notif-time">{getRelativeTime(Date.now() - (item.timestamp === 'Now' ? 0 : 3600000))}</span>
                                {/* Mocking relative time for now since timestamp in mock was string text occasionally */}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default NotificationCenter;
