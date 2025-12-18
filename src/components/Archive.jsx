import React, { useState } from 'react';
import { Search, Calendar } from 'lucide-react';
import { mockAnnouncements } from '../data/mockData';
import '../styles/Forms.css';
import '../styles/HomeDashboard.css';

const Archive = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filtered = mockAnnouncements.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.summary.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            <h2 className="section-title">Archive</h2>

            <div className="search-bar">
                <Search size={20} color="var(--color-text-muted)" />
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search keywords, dates..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="feed">
                {filtered.map((item) => (
                    <div key={item.id} className="announcement-card">
                        <div className="card-header">
                            <h3 className="card-title">{item.title}</h3>
                        </div>
                        <div className="card-footer">
                            <span className="source-info">{item.source}</span>
                            <span className="timestamp">
                                <Calendar size={12} style={{ marginRight: '4px' }} /> {new Date(item.timestamp).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Archive;
