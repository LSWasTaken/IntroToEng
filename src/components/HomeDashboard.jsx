import React, { useState } from 'react';
import { BadgeCheck, ShieldAlert, ChevronDown, ChevronUp, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getRelativeTime } from '../data/mockData';
import '../styles/HomeDashboard.css';

const HomeDashboard = () => {
    const { announcements, markAsRead } = useApp();
    const [expandedId, setExpandedId] = useState(null);

    const toggleExpand = (id) => {
        if (expandedId === id) {
            setExpandedId(null);
        } else {
            setExpandedId(id);
            markAsRead(id);
        }
    };

    return (
        <div className="dashboard-container">
            <h2 className="section-title">Latest Updates</h2>
            <div className="feed">
                {announcements.map((item) => (
                    <div
                        key={item.id}
                        className={`announcement-card ${item.priority === 'critical' ? 'urgent' : ''} ${!item.read ? 'unread' : ''}`}
                        onClick={() => toggleExpand(item.id)}
                    >
                        <div className="card-header">
                            <div className="title-row">
                                {!item.read && <div className="unread-dot" />}
                                <h3 className="card-title">{item.title}</h3>
                            </div>

                            <div className="card-badges">
                                {item.priority === 'critical' && (
                                    <div className="badge urgent-badge" title="Urgent">
                                        <ShieldAlert size={18} color="var(--color-urgent)" fill="var(--color-urgent)" fillOpacity={0.2} />
                                    </div>
                                )}
                                {item.isOfficial && (
                                    <div className="badge official-badge" title="Official">
                                        <BadgeCheck size={18} color="var(--color-official)" fill="var(--color-official)" fillOpacity={0.1} />
                                    </div>
                                )}
                            </div>
                        </div>

                        <p className="text-summary">{item.summary}</p>

                        {expandedId === item.id && item.content && (
                            <div className="expanded-content">
                                <p>{item.content}</p>
                                {item.tags && (
                                    <div className="tags-row">
                                        {item.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="card-footer">
                            <span className="source-info">{item.source}</span>
                            <span className="timestamp">
                                <Clock size={12} style={{ marginRight: 4 }} />
                                {getRelativeTime(item.timestamp)}
                            </span>
                        </div>

                        <div className="expand-hint">
                            {expandedId === item.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default HomeDashboard;
