function NoticeModal({
  title,
  date,
  category,
  description,
  onClose
}) {
  const formattedDate = new Date(
    date + "T00:00:00"
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={event => event.stopPropagation()}
      >

        <button
          className="close-btn"
          onClick={onClose}
          aria-label="Close announcement"
        >
          ✕
        </button>

        <span className={`category-badge ${category.toLowerCase()}`}>
          {category}
        </span>

        <h2>{title}</h2>

        <p className="modal-date">
          📅 {formattedDate}
        </p>

        <div className="modal-description">
          {description}
        </div>

        <button
          className="modal-close-button"
          onClick={onClose}
        >
          Close
        </button>

      </div>
    </div>
  );
}

export default NoticeModal;