export const mockAnnouncements = [
    {
        id: 1,
        title: "Suspension of Classes (All Levels)",
        summary: "Classes are suspended today, Dec 18, due to inclement weather. Stay safe and dry.",
        source: "Office of the Secretary General",
        timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(), // 10 mins ago
        isOfficial: true,
        priority: "critical", // critical, important, informational
        category: "admin",
        tags: ["#Suspension", "#Weather"],
        read: false,
        content: "Classes in all levels, both onsite and online, are suspended today due to Typhoon Egay. Administrative work is also suspended."
    },
    {
        id: 2,
        title: "Paskuhan 2025 Concert Lineup",
        summary: "Get ready for the biggest event of the year! Here are the bands performing...",
        source: "UST Central Student Council",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        isOfficial: true,
        priority: "informational",
        category: "event",
        tags: ["#Paskuhan", "#Events"],
        read: true,
        content: "The lineup includes: Ben&Ben, Lola Amour, and Dilaw. Gates open at 2PM. Don't forget your ID!"
    },
    {
        id: 3,
        title: "Library Hours Adjustment",
        summary: "The main library will close early this Friday for maintenance.",
        source: "UST Library",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
        isOfficial: true,
        priority: "important",
        category: "academic",
        tags: ["#Library", "#Schedule"],
        read: true,
        content: "Regular operations will resume on Saturday. Online resources remain accessible 24/7."
    },
    {
        id: 4,
        title: "Engineering Week Registration",
        summary: "Sign ups for the sports fest are now open at the lobby.",
        source: "Faculty of Engineering",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25).toISOString(), // 1 day ago
        isOfficial: false,
        priority: "informational",
        category: "org",
        tags: ["#Sports", "#EngWeek"],
        read: true,
        content: "Join the inter-department basketball and volleyball leagues. Deadline for registration is on Monday."
    }
];

export const mockNotifications = [
    {
        id: 1,
        title: "Urgent: Building Inspection",
        message: "Main building will be closed from 1PM-3PM.",
        type: "critical",
        timestamp: "Now",
        read: false
    },
    {
        id: 2,
        title: "New Grade Posted",
        message: "Your grade for Chem 101 has been uploaded.",
        type: "important", // Mapped to general usually, but logic might distinguish
        timestamp: "1 hour ago",
        read: false
    },
    {
        id: 3,
        title: "Event Reminder",
        message: "Paskuhan mass starts at 5PM.",
        type: "informational",
        timestamp: "3 hours ago",
        read: true
    }
];

export const getRelativeTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 172800) return 'Yesterday';
    return date.toLocaleDateString();
};
