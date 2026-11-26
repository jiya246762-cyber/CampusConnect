function Header() {
  return (
    <header className="header">
      <div className="header-content">

        <a href="#" className="logo">
          <div className="logo-icon">C</div>
          <span>CampusConnect</span>
        </a>

        <nav className="navbar">
          <a href="#">Home</a>
          <a href="#notices">Announcements</a>
          <a href="#add-notice">Add Notice</a>
        </nav>

        <div className="student-profile">
          <div className="profile-avatar">J</div>
          <span>Student</span>
        </div>

      </div>
    </header>
  );
}

export default Header;