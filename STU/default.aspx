<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NUB Portal Student Gate</title>
  <link rel="stylesheet" href="../css/styles.css" />
</head>
<body>
  <div class="portal-shell" id="portalShell">
    <!-- Fixed Top Header Bar -->
    <header class="top-header" role="banner">
      <div class="header-student-name" id="headerName">Belal Mohamed Ramadan Mohamed</div>
      <button
        type="button"
        class="menu-toggle-btn"
        id="menuToggleBtn"
        aria-label="Open side menu"
        aria-expanded="false"
        aria-controls="sideDrawer"
      >
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
    </header>

    <!-- Backdrop for closing sidebar when clicking outside -->
    <div class="drawer-backdrop" id="drawerBackdrop" aria-hidden="true"></div>

    <!-- Push Right-Side Drawer Menu (#003F15) -->
    <aside class="side-drawer" id="sideDrawer" aria-label="Demo student menu" aria-hidden="true">
      <div class="sidebar-avatar-wrap">
        <img src="../assets/student-avatar.jpg" alt="Belal Mohamed Ramadan Mohamed" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />
      </div>

      <h2 class="sidebar-name" id="sidebarName">Belal Mohamed Ramadan Mohamed</h2>

      <div class="sidebar-meta">
        <span id="sidebarFaculty">Faculty of Computer Science<br />Computer Science</span>
        <span><span id="sidebarYear">Sophomore |</span> <span id="sidebarId">241050230</span></span>
      </div>

      <hr class="sidebar-divider" />

      <p class="sidebar-greeting" id="sidebarGreeting">University Greeting</p>
      <p class="sidebar-welcome" id="sidebarWelcome">Welcome In Your New Portal</p>

      <div class="sidebar-actions">
        <button
          type="button"
          class="sidebar-action-btn"
          id="logoutBtn"
          aria-label="Sign out"
          title="Sign out"
        >
          <span data-icon="powerIcon"></span>
        </button>

        <button
          type="button"
          class="sidebar-action-btn"
          id="passwordBtn"
          aria-label="Change password"
          title="Change password"
        >
          <span data-icon="keyIcon"></span>
        </button>

        <button
          type="button"
          class="sidebar-action-btn"
          id="langToggleBtn"
          aria-label="Switch language"
          title="Switch language"
        >
          <span class="lang-badge" id="langBadge">ط¹</span>
        </button>
      </div>
    </aside>

    <!-- Main Scrollable Portal Content -->
    <div class="page-wrapper">

      <main class="page-content">
        <!-- Logo & Title -->
        <section class="brand-block">
          <div class="demo-logo-wrap" data-icon="demoLogo"></div>
          <h1 class="portal-title" id="portalTitle">NUB Portal Student Gate</h1>
        </section>

        <!-- Sample Announcements -->
        <section class="notice-section" aria-label="Sample announcements">
          <a href="#quality-survey" class="quality-survey-link" dir="rtl" data-toast="ط£ط³طھط¨ظٹط§ظ† ط§ظ„ط¬ظˆط¯ط©">
            ط£ط³طھط¨ظٹط§ظ† ط§ظ„ط¬ظˆط¯ط©
          </a>

          <a href="#sample-notice" class="military-notice-link" dir="rtl" data-toast="طھظ†ط¨ظٹظ‡ ط§ظ„طھط±ط¨ظٹط© ط§ظ„ط¹ط³ظƒط±ظٹط©">
            "ط¹ط²ظٹط²ظٹ ط§ظ„ط·ط§ظ„ط¨ ظٹط±ط¬ظ‰ ط§ظ„ط¹ظ„ظ… ط¨ط£ظ†ظ‡ ظ„ظ† ظٹطھظ… ط§ط¹طھظ…ط§ط¯ طھط®ط±ط¬ظƒ ظپظٹ ط­ط§ظ„ط© ط¹ط¯ظ… ط§ط¬طھظٹط§ط²ظƒ ظ„ط¯ظˆط±ط© ط§ظ„طھط±ط¨ظٹط© ط§ظ„ط¹ط³ظƒط±ظٹط© ط¨ظ†ط¬ط§ط­ ظ‚ط¨ظ„ ط¯ظˆط± ط§ظ„طھط®ط±ط¬ ط§ظ„ط®ط§طµ ط¨ظƒ"
          </a>
        </section>

        <!-- Service Icons Grid -->
        <section class="services-grid" aria-label="Student services">
          <!-- Row 1 -->
          <div class="service-row row-1">
            <a href="#campus-feed" class="service-tile" data-toast="NUB Yammer">
              <span class="tile-icon" data-icon="yammer"></span>
              <span class="tile-label">NUB Yammer</span>
            </a>

            <a href="#admission-application" class="service-tile" data-toast="Admission Application (Demo)">
              <span class="tile-icon" data-icon="admission"></span>
              <span class="tile-label">Admission Application</span>
            </a>
          </div>

          <!-- Row 2 -->
          <div class="service-row row-2">
            <a href="#study-time-table" class="service-tile" data-toast="Study Time Table (Demo)">
              <span class="tile-icon" data-icon="studyTimeTable"></span>
              <span class="tile-label visited">Study Time Table</span>
            </a>

            <a href="#academic-registration" class="service-tile" data-toast="Academic Registration (Demo)">
              <span class="tile-icon has-soft-shadow" data-icon="gradPencil-1"></span>
              <span class="tile-label">Academic Registration</span>
            </a>
          </div>

          <!-- Row 3 -->
          <div class="service-row row-3">
            <a href="#student-grades" class="service-tile" data-toast="Student Grades (Demo)">
              <span class="tile-icon" data-icon="grades"></span>
              <span class="tile-label visited">Student Grades</span>
            </a>

            <a href="#summer-reservation" class="service-tile" data-toast="Summer Reservation (Demo)">
              <span class="tile-icon has-soft-shadow" data-icon="gradPencil-2"></span>
              <span class="tile-label">Summer Reservation</span>
            </a>
          </div>

          <!-- Row 4 -->
          <div class="service-row row-4">
            <a href="#update-photo" class="service-tile" data-toast="طھط­ط¯ظٹط« ط¨ظٹط§ظ†ط§طھ ط§ظ„طµظˆط±ط© ط§ظ„ط´ط®طµظٹط© (طھط¬ط±ظٹط¨ظٹ)">
              <span class="tile-icon has-soft-shadow" data-icon="gradPencil-3"></span>
              <span class="tile-label ar-label" dir="rtl">طھط­ط¯ظٹط« ط¨ظٹط§ظ†ط§طھ ط§ظ„طµظˆط±ط© ط§ظ„ط´ط®طµظٹط©</span>
            </a>

            <a href="#lms" class="service-tile" data-toast="LMS (Demo)">
              <span class="tile-icon" data-icon="lms"></span>
              <span class="tile-label visited">LMS</span>
            </a>
          </div>

          <!-- Row 5 -->
          <div class="service-row row-5">
            <a href="#fees-application" class="service-tile" data-toast="Fee's Application (Demo)">
              <span class="tile-icon" data-icon="fees"></span>
              <span class="tile-label visited">Fee's Application</span>
            </a>

            <a href="#attendance-report" class="service-tile" data-toast="Attendance Report (Demo)">
              <span class="tile-icon" data-icon="attendance"></span>
              <span class="tile-label">Attendance Report</span>
            </a>

            <a href="#absent-report" class="service-tile" data-toast="Absent Report (Demo)">
              <span class="tile-icon" data-icon="absent"></span>
              <span class="tile-label">Absent Report</span>
            </a>
          </div>

          <!-- Row 6 -->
          <div class="service-row row-6">
            <a href="#email-system" class="service-tile" data-toast="E-mail System (Demo)">
              <span class="tile-icon" data-icon="email"></span>
              <span class="tile-label">University E-mail System</span>
            </a>

            <a href="#logfile" class="service-tile" data-toast="Logfile (Demo)">
              <span class="tile-icon" data-icon="logfile-1"></span>
              <span class="tile-label">Logfile</span>
            </a>
          </div>

          <!-- Row 7 -->
          <div class="service-row row-7">
            <a href="#reservation" class="service-tile" data-toast="Reservation (Demo)">
              <span class="tile-icon" data-icon="logfile-2"></span>
              <span class="tile-label">Reservation</span>
            </a>

            <a href="#timetable-logfile" class="service-tile" data-toast="Timetable Logfile (Demo)">
              <span class="tile-icon" data-icon="timetableLogfile"></span>
              <span class="tile-label">Timetable Logfile</span>
            </a>

            <a href="#qr-scanner" class="service-tile" data-toast="QR scanner (Demo)">
              <span class="tile-icon qr-icon" data-icon="demoQr"></span>
              <span class="tile-label">QR scanner</span>
            </a>
          </div>
        </section>

        <!-- Bottom Attendance Blue Arabic Notice -->
        <section class="bottom-notice-wrap" aria-label="Attendance notice">
          <a href="#attendance-notice" class="attendance-notice-link" dir="rtl" data-toast="طھظ†ط¨ظٹظ‡ ط§ظ„ط­ط¶ظˆط± ظˆط§ظ„ط؛ظٹط§ط¨">
            ظٹط±ط¬ظ‰ ظ…ظ† ط§ظ„ط·ظ„ط§ط¨ ظ…طھط§ط¨ط¹ط© ط§ظ„ط؛ظٹط§ط¨ ظˆط§ظ„ط­ط¶ظˆط± ط§ظ„ط®ط§طµ ط¨ظ‡ظ… ط¹ظ„ظ‰ ط§ظ„ظ…ظˆظ‚ط¹ ط§ظ„ط¥ظ„ظƒطھط±ظˆظ†ظٹ ط¨ط¹ط¯ ظ…ط±ظˆط± 12ط³ط§ط¹ط© ظ…ظ† ط§ظ„ط­ط¶ظˆط± ظ„ظ…ط¹ط±ظپط© ظ†ط³ط¨ط© ط§ظ„ط؛ظٹط§ط¨ ظˆط§ظ„ظ…طھط§ط¨ط¹ط© ظ…ط¹ ط§ظ„ظ‚ط³ظ… ط§ظ„ظ…ط®طھطµ ط¨ط§ظ„ط؛ظٹط§ط¨ ط¹ظ†ط¯ ط­ط¯ظˆط« ظ…ط´ظƒظ„ط© ظ…طھط¹ظ„ظ‚ط© ط¨ط§ظ„ط­ط¶ظˆط± ظˆط³ط±ط¹ط© ط­ظ„ظ‡ط§ ظ„ط¹ط¯ظ… طھظƒط±ط§ط± ط§ظ„ظ…ط´ظƒظ„ط©
          </a>
        </section>

        <!-- Footer -->
        <footer class="portal-footer">
          <div>&copy; NUB PORTAL. All rights reserved.</div>
          <div>IT Department <span style="text-decoration: underline;">NUB.edu.eg</span></div>
        </footer>
      </main>
    </div>

    <!-- Lightweight feedback toast -->
    <div class="portal-toast" id="portalToast" role="status" aria-live="polite"></div>
  </div>

  <script src="../js/icons.js"></script>
  <script src="../js/app.js"></script>
</body>
</html>

