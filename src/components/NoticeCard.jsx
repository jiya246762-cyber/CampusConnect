function NoticeCard({
  notice,
  isRead,
  onMarkRead,
  onViewDetails,
  onEdit,
  onDelete
}) {
  const formattedDate = new Date(
    notice.date + "T00:00:00"
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <article className={`notice-card ${isRead ? "is-read" : ""}`}>

      <div className="card-top">
        <span className={`category-badge ${notice.category.toLowerCase()}`}>
          {notice.category}
        </span>

        <span className="notice-date">
          {formattedDate}
        </span>
      </div>

      <h3>{notice.title}</h3>

      <p className="notice-description">
        {notice.description}
      </p>

      <div className="card-footer">

        <span className={isRead ? "status-read" : "status-unread"}>
          {isRead ? "✓ Read" : "● Unread"}
        </span>

        <div className="card-actions">

          <button
            className="details-btn"
            onClick={onViewDetails}
          >
            View
          </button>

          <button
            className="edit-btn"
            onClick={onEdit}
          >
            Edit
          </button>

          <button
            className="delete-card-btn"
            onClick={onDelete}
          >
            Delete
          </button>

          <button
            className="mark-btn"
            onClick={onMarkRead}
          >
            {isRead ? "Mark Unread" : "Mark Read"}
          </button>

        </div>

      </div>

    </article>
  );
}

export default NoticeCard;