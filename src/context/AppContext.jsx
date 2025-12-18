import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockAnnouncements, mockNotifications } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // User Role: 'student' | 'admin'
    const [userRole, setUserRole] = useState(null);

    // Theme Logic
    const [theme, setTheme] = useState(() => {
        // 1. Check local storage
        const saved = localStorage.getItem('theme');
        if (saved) return saved;
        // 2. Check system preference
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
        return 'light';
    });

    useEffect(() => {
        localStorage.setItem('theme', theme);
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    // Data
    const [announcements, setAnnouncements] = useState([]);
    const [notifications, setNotifications] = useState([]);

    // Settings
    const [isOffline, setIsOffline] = useState(false);
    const [quietHours, setQuietHours] = useState({ enabled: false, start: '22:00', end: '07:00' });
    const [subscriptions, setSubscriptions] = useState({
        engineering: true,
        science: false,
        arts: false,
        commerce: true
    });

    // Effects
    useEffect(() => {
        setAnnouncements(mockAnnouncements);
        setNotifications(mockNotifications);
    }, []);

    const markAsRead = (id) => {
        setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
    };

    const addAnnouncement = (newPost) => {
        const post = {
            id: Date.now(),
            ...newPost,
            timestamp: new Date().toISOString(),
            isOfficial: true,
            read: false,
            category: 'admin'
        };
        setAnnouncements([post, ...announcements]);
    };

    const toggleSubscription = (key) => {
        setSubscriptions(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const unreadCount = announcements.filter(a => !a.read).length;

    return (
        <AppContext.Provider value={{
            userRole,
            setUserRole,
            theme,
            toggleTheme,
            announcements,
            notifications,
            markAsRead,
            addAnnouncement,
            isOffline,
            setIsOffline,
            quietHours,
            setQuietHours,
            subscriptions,
            toggleSubscription,
            unreadCount
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
