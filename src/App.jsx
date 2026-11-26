import { useState, useEffect } from "react";
import Header from "./components/Header";
import NoticeCard from "./components/NoticeCard";
import NoticeModal from "./components/NoticeModal";
import "./App.css";

const initialNotices = [
  {
    id: 1,
    title: "Mid Semester Examination",
    date: "2026-11-15",
    category: "Academic",
    description: "Examinations will begin next week. Check your timetable."
  },
  {
    id: 2,
    title: "Annual Sports Day",
    date: "2026-11-18",
    category: "Events",
    description: "Get ready for our annual sports day!"
  },
  {
    id: 3,
    title: "Library Timing Update",
    date: "2026-11-12",
    category: "General",
    description: "The library will remain open until 8 PM."
  },
  {
    id: 4,
    title: "Placement Drive",
    date: "2026-11-20",
    category: "Placement",
    description: "Prepare your resume for the upcoming placement drive."
  },
  {
    id: 5,
    title: "Hackathon Registration",
    date: "2026-11-22",
    category: "Events",
    description: "Register for our upcoming college hackathon."
  }
];

function App() {
  // Load notices from Local Storage
  const [notices, setNotices] = useState(() => {
    try {
      const saved = localStorage.getItem("notices");
      return saved ? JSON.parse(saved) : initialNotices;
    } catch {
      return initialNotices;
    }
  });

  // Load read notice IDs
  const [readNotices, setReadNotices] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("readNotices") || "[]"
      );
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("default");
  const [readFilter, setReadFilter] = useState("All");

  const [selectedNotice, setSelectedNotice] = useState(null);
  const [editingNotice, setEditingNotice] = useState(null);
  const [deleteNoticeId, setDeleteNoticeId] = useState(null);

  const [toast, setToast] = useState("");

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Academic");
  const [newDate, setNewDate] = useState("");
  const [newDescription, setNewDescription] = useState("");

  const categories = [
    "All",
    "Academic",
    "Events",
    "General",
    "Placement"
  ];

  // Save notices whenever they change
  useEffect(() => {
    localStorage.setItem("notices", JSON.stringify(notices));
  }, [notices]);

  // Save read status whenever it changes
  useEffect(() => {
    localStorage.setItem(
      "readNotices",
      JSON.stringify(readNotices)
    );
  }, [readNotices]);

  // Escape key closes popup
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelectedNotice(null);
        setEditingNotice(null);
        setDeleteNoticeId(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Toast notification
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => {
      setToast("");
    }, 2500);

    return () => clearTimeout(timer);
  }, [toast]);

  // Add new notice
  function handleAddNotice(event) {
    event.preventDefault();

    const newNotice = {
      id: Date.now(),
      title: newTitle.trim(),
      date: newDate,
      category: newCategory,
      description: newDescription.trim()
    };

    setNotices(previous => [...previous, newNotice]);

    setNewTitle("");
    setNewDate("");
    setNewCategory("Academic");
    setNewDescription("");

    setToast("Notice published successfully!");
  }

  // Mark notice as read or unread
  function handleMarkRead(id) {
    setReadNotices(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );

    setToast(
      readNotices.includes(id)
        ? "Notice marked as unread!"
        : "Notice marked as read!"
    );
  }

  // Mark all notices as read
  function handleMarkAllRead() {
    setReadNotices(notices.map(notice => notice.id));
    setToast("All notices marked as read!");
  }

  // Edit notice
  function handleEditNotice(event) {
    event.preventDefault();

    setNotices(previous =>
      previous.map(notice =>
        notice.id === editingNotice.id
          ? editingNotice
          : notice
      )
    );

    setEditingNotice(null);
    setToast("Notice updated successfully!");
  }

  // Delete notice
  function handleDeleteNotice() {
    setNotices(previous =>
      previous.filter(notice => notice.id !== deleteNoticeId)
    );

    setReadNotices(previous =>
      previous.filter(id => id !== deleteNoticeId)
    );

    setDeleteNoticeId(null);
    setToast("Notice deleted successfully!");
  }

  // Filter notices by category and search
  const filteredNotices = notices.filter(notice => {
    const matchesCategory =
      activeCategory === "All" ||
      notice.category === activeCategory;

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      notice.title.toLowerCase().includes(search) ||
      notice.description.toLowerCase().includes(search) ||
      notice.category.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  // Sort notices by date
  const sortedNotices = [...filteredNotices].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);

    if (sortOrder === "newest") return dateB - dateA;
    if (sortOrder === "oldest") return dateA - dateB;

    return 0;
  });

  // Filter read and unread notices
  const visibleNotices = sortedNotices.filter(notice => {
    if (readFilter === "Read") {
      return readNotices.includes(notice.id);
    }

    if (readFilter === "Unread") {
      return !readNotices.includes(notice.id);
    }

    return true;
  });

  // Dashboard statistics
  const totalNotices = notices.length;

  const totalRead = notices.filter(notice =>
    readNotices.includes(notice.id)
  ).length;

  const totalUnread = totalNotices - totalRead;

  return (
    <div className="app">

      <Header />

      <main className="container">

        {/* Hero section */}
        <section className="hero">
          <p className="hero-label">YOUR CAMPUS, YOUR UPDATES</p>
          <h1>Stay Updated!</h1>
          <p>
            Everything happening on your campus, all in one place.
          </p>
        </section>

        {/* Dashboard statistics */}
        <section className="stats-container">

          <div className="stat-card total">
            <h3>Total Notices</h3>
            <h1>{totalNotices}</h1>
          </div>

          <div className="stat-card read">
            <h3>Read Notices</h3>
            <h1>{totalRead}</h1>
          </div>

          <div className="stat-card unread">
            <h3>Unread Notices</h3>
            <h1>{totalUnread}</h1>
          </div>

        </section>

        {/* Add notice form */}
        <section className="add-notice" id="add-notice">

          <h2>Publish New Announcement</h2>
          <p className="form-subtitle">
            Share important updates with your campus community.
          </p>

          <form onSubmit={handleAddNotice}>

            <input
              type="text"
              placeholder="Enter notice title"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              required
            />

            <select
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
            >
              <option value="Academic">Academic</option>
              <option value="Events">Events</option>
              <option value="General">General</option>
              <option value="Placement">Placement</option>
            </select>

            <input
              type="date"
              value={newDate}
              onChange={e => setNewDate(e.target.value)}
              required
            />

            <textarea
              placeholder="Write announcement description..."
              value={newDescription}
              onChange={e => setNewDescription(e.target.value)}
              required
            />

            <button type="submit" className="publish-btn">
              + Publish Notice
            </button>

          </form>
        </section>

        {/* Announcement section */}
        <section id="notices">

          <div className="section-title">
            <div>
              <h2>Latest Announcements</h2>
              <p>Stay informed about your campus activities.</p>
            </div>

            <span className="notice-count">
              {visibleNotices.length} Notices
            </span>
          </div>

          {/* Search */}
          <div className="search-box">
            <input
              type="search"
              placeholder="Search announcements..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />

            {searchTerm && (
              <button
                className="clear-search"
                onClick={() => setSearchTerm("")}
              >
                Clear
              </button>
            )}
          </div>

          {/* Sorting */}
          <div className="sort-box">
            <label htmlFor="sortOrder">Sort by:</label>

            <select
              id="sortOrder"
              value={sortOrder}
              onChange={e => setSortOrder(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          {/* Read filters */}
          <div className="filter-group">
            <p>Notice Status</p>

            <div className="read-filters">
              {["All", "Unread", "Read"].map(filter => (
                <button
                  key={filter}
                  className={readFilter === filter ? "active" : ""}
                  onClick={() => setReadFilter(filter)}
                >
                  {filter}
                </button>
              ))}

              <button
                className="mark-all-btn"
                onClick={handleMarkAllRead}
                disabled={totalUnread === 0}
              >
                Mark All as Read
              </button>
            </div>
          </div>

          {/* Category filters */}
          <div className="filter-group">
            <p>Categories</p>

            <div className="filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={
                    activeCategory === category ? "active" : ""
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Notice cards */}
          <div className="notice-grid">

            {visibleNotices.length > 0 ? (
              visibleNotices.map(notice => (
                <NoticeCard
                  key={notice.id}
                  notice={notice}
                  isRead={readNotices.includes(notice.id)}
                  onMarkRead={() => handleMarkRead(notice.id)}
                  onViewDetails={() => setSelectedNotice(notice)}
                  onEdit={() => setEditingNotice({...notice})}
                  onDelete={() => setDeleteNoticeId(notice.id)}
                />
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📭</div>
                <h3>No announcements found</h3>
                <p>Try changing your search or filters.</p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("All");
                    setReadFilter("All");
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}

          </div>

        </section>

        {/* Notice details modal */}
        {selectedNotice && (
          <NoticeModal
            title={selectedNotice.title}
            date={selectedNotice.date}
            category={selectedNotice.category}
            description={selectedNotice.description}
            onClose={() => setSelectedNotice(null)}
          />
        )}

        {/* Edit modal */}
        {editingNotice && (
          <div
            className="modal-overlay"
            onClick={() => setEditingNotice(null)}
          >
            <div
              className="modal"
              onClick={e => e.stopPropagation()}
            >

              <button
                className="close-btn"
                onClick={() => setEditingNotice(null)}
              >
                ✕
              </button>

              <h2>Edit Announcement</h2>

              <form
                className="edit-form"
                onSubmit={handleEditNotice}
              >

                <input
                  type="text"
                  value={editingNotice.title}
                  onChange={e =>
                    setEditingNotice({
                      ...editingNotice,
                      title: e.target.value
                    })
                  }
                  required
                />

                <select
                  value={editingNotice.category}
                  onChange={e =>
                    setEditingNotice({
                      ...editingNotice,
                      category: e.target.value
                    })
                  }
                >
                  <option>Academic</option>
                  <option>Events</option>
                  <option>General</option>
                  <option>Placement</option>
                </select>

                <input
                  type="date"
                  value={editingNotice.date}
                  onChange={e =>
                    setEditingNotice({
                      ...editingNotice,
                      date: e.target.value
                    })
                  }
                  required
                />

                <textarea
                  value={editingNotice.description}
                  onChange={e =>
                    setEditingNotice({
                      ...editingNotice,
                      description: e.target.value
                    })
                  }
                  required
                />

                <button type="submit" className="publish-btn">
                  Save Changes
                </button>

              </form>

            </div>
          </div>
        )}

        {/* Delete confirmation */}
        {deleteNoticeId !== null && (
          <div
            className="modal-overlay"
            onClick={() => setDeleteNoticeId(null)}
          >
            <div
              className="confirm-modal"
              onClick={e => e.stopPropagation()}
            >

              <div className="delete-icon">!</div>

              <h2>Delete Announcement?</h2>

              <p>
                Are you sure you want to delete this announcement?
                This action cannot be undone.
              </p>

              <div className="confirm-actions">

                <button
                  className="cancel-btn"
                  onClick={() => setDeleteNoticeId(null)}
                >
                  Cancel
                </button>

                <button
                  className="delete-btn"
                  onClick={handleDeleteNotice}
                >
                  Yes, Delete
                </button>

              </div>

            </div>
          </div>
        )}

      </main>

      {/* Toast notification */}
      {toast && (
        <div className="toast">
          <span>✓</span>
          {toast}
        </div>
      )}

      <footer>
        <p>© 2026 CampusConnect | Made for Students</p>
      </footer>

    </div>
  );
}

export default App;