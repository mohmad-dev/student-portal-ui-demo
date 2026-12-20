/**
 * Generic SVG vector artwork for the Student Portal UI Demo.
 * Each portal tile icon uses a 72x72 circular viewBox with flat-UI colors and long shadows.
 */
window.PORTAL_ICONS = {
  /** Circular NUB Nahda University official-style portal logo */
  demoLogo: `
    <svg viewBox="0 0 120 120" width="134" height="134" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="NUB Nahda University Logo">
      <circle cx="60" cy="60" r="60" fill="#1D4073"/>
      <!-- NUB official-style central arch peak with stepped architectural wings -->
      <g fill="none" stroke="#FFFFFF" stroke-linecap="square" stroke-linejoin="miter">
        <!-- Central triangular arch -->
        <polygon points="60,15 44,31 76,31" stroke-width="3.4"/>
        <!-- Left & right stepped architectural blocks -->
        <path d="M28,31 V24 H37 V27 H44" stroke-width="2.8"/>
        <path d="M92,31 V24 H83 V27 H76" stroke-width="2.8"/>
        <!-- Inner vertical pillars under stepped wings -->
        <line x1="35" y1="24" x2="35" y2="31" stroke-width="2.2"/>
        <line x1="85" y1="24" x2="85" y2="31" stroke-width="2.2"/>
        <!-- Base horizontal bar -->
        <line x1="25" y1="34.5" x2="95" y2="34.5" stroke-width="3.2"/>
      </g>
      <text x="60" y="61" text-anchor="middle" fill="#FFFFFF"
            font-family="Arial, Helvetica, sans-serif"
            font-size="27" font-weight="900" letter-spacing="2">NUB</text>
      <line x1="24" y1="68" x2="96" y2="68" stroke="#FFFFFF" stroke-width="0.9" opacity="0.85"/>
      <text x="60" y="79" text-anchor="middle" fill="#FFFFFF"
            font-family="Arial, Helvetica, sans-serif"
            font-size="7.7" letter-spacing="0.3"><tspan font-weight="800">NAHDA</tspan> <tspan font-weight="400">UNIVERSITY</tspan></text>
      <text x="60" y="88" text-anchor="middle" fill="#FFFFFF"
            font-family="Arial, Helvetica, sans-serif"
            font-size="5.6" font-weight="400" letter-spacing="2.4" opacity="0.88">IN BENI SUEF</text>
      <text x="60" y="98" text-anchor="middle" fill="#FFFFFF"
            font-family="Tahoma, Arial, sans-serif"
            font-size="6.4" font-weight="700" direction="rtl">جامعة النهضة • بني سويف</text>
    </svg>
  `,

  /** Neutral placeholder avatar silhouette (no personal photo) */
  demoAvatar: `
    <svg viewBox="0 0 64 76" width="64" height="76" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Demo user avatar">
      <rect width="64" height="76" fill="#DDE5E1"/>
      <circle cx="32" cy="28" r="13" fill="#6F8A7B"/>
      <path d="M8 76 C8 56 18 46 32 46 C46 46 56 56 56 76 Z" fill="#6F8A7B"/>
    </svg>
  `,

  /** Generic decorative placeholder QR icon (non-personal sample graphic) */
  demoQr: `
    <svg viewBox="0 0 64 64" width="64" height="64" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR scanner icon">
      <g fill="#111111">
        <!-- Top-left finder -->
        <path d="M6,6 H24 V24 H6 Z M10,10 V20 H20 V10 Z"/>
        <rect x="13" y="13" width="4" height="4"/>
        <!-- Top-right finder -->
        <path d="M40,6 H58 V24 H40 Z M44,10 V20 H54 V10 Z"/>
        <rect x="47" y="13" width="4" height="4"/>
        <!-- Bottom-left finder -->
        <path d="M6,40 H24 V58 H6 Z M10,44 V54 H20 V44 Z"/>
        <rect x="13" y="47" width="4" height="4"/>
        <!-- Decorative neutral dots -->
        <rect x="29" y="8" width="4" height="4"/>
        <rect x="29" y="16" width="4" height="4"/>
        <rect x="33" y="20" width="4" height="4"/>
        <rect x="8" y="29" width="4" height="4"/>
        <rect x="16" y="29" width="8" height="4"/>
        <rect x="29" y="29" width="6" height="6"/>
        <rect x="40" y="29" width="4" height="4"/>
        <rect x="48" y="29" width="8" height="4"/>
        <rect x="29" y="40" width="4" height="8"/>
        <rect x="37" y="38" width="4" height="4"/>
        <rect x="45" y="41" width="6" height="6"/>
        <rect x="54" y="40" width="4" height="4"/>
        <rect x="37" y="49" width="6" height="4"/>
        <rect x="48" y="51" width="8" height="5"/>
        <rect x="29" y="53" width="4" height="5"/>
      </g>
    </svg>
  `,

  /** 1. Campus Feed — bright blue circle (#0072FF) with white 'y' and 3 radiating dashes */
  yammer: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <circle cx="36" cy="36" r="36" fill="#0072FF"/>
      <!-- Lowercase stylized 'y' -->
      <path d="M22.2 27.6 C21.8 26.2 22.8 24.8 24.3 24.8 C25.3 24.8 26.2 25.4 26.5 26.4 L31.1 39.2 L35.2 26.5 C35.5 25.5 36.4 24.8 37.5 24.8 C39 24.8 40 26.3 39.5 27.7 L31.6 50.1 C30.4 53.5 27.6 55 24.2 54.6 C22.9 54.4 22.1 53.3 22.3 52.1 C22.5 50.9 23.6 50.1 24.8 50.2 C26.2 50.4 27 49.7 27.6 48 L28.8 44.8 L22.2 27.6 Z" fill="#FFFFFF"/>
      <!-- 3 radiating Yammer lines -->
      <line x1="42.5" y1="30.2" x2="50.8" y2="25.6" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
      <line x1="44.2" y1="36.2" x2="53.6" y2="36.2" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
      <line x1="42.5" y1="42.2" x2="50.8" y2="46.8" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
    </svg>
  `,

  /** 2. Admission Application — crimson red circle (#C81038) with parchment scroll & medal ribbon */
  admission: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-admission"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-admission)">
        <circle cx="36" cy="36" r="36" fill="#C81038"/>
        <!-- Flat long shadow -->
        <polygon points="30,21 53,21 72,40 72,72 44,72 19,47" fill="#940B29" opacity="0.58"/>
        <!-- Top rolled lip extending right -->
        <path d="M29,21 H52 A4,4 0 0 1 56,25 A2.5,2.5 0 0 1 53.5,27.5 H49 V24 H29 Z" fill="#FFFFFF"/>
        <!-- Scroll body -->
        <path d="M29,21 H48 V46 C48,50 45,52 41,52 H21 C18,52 16,50 16,47 H42 V24 H29 Z" fill="#FFFFFF"/>
        <!-- Left ribbon badge -->
        <circle cx="24" cy="27" r="4.8" fill="#FFFFFF"/>
        <circle cx="24" cy="27" r="2.2" fill="#C81038"/>
        <polygon points="21.2,32 21.2,41.5 24,39 26.8,41.5 26.8,32" fill="#FFFFFF"/>
        <!-- Text lines on scroll -->
        <rect x="31" y="25.5" width="12.5" height="2.4" rx="1" fill="#FFFFFF"/>
        <rect x="31" y="30.5" width="12.5" height="2.4" rx="1" fill="#FFFFFF"/>
        <rect x="31" y="35.5" width="10" height="2.4" rx="1" fill="#FFFFFF"/>
        <!-- Cutout inner body to match crisp crimson background behind text lines -->
        <rect x="29" y="24" width="16" height="19" fill="#C81038"/>
        <rect x="31.5" y="26.5" width="11" height="2.3" rx="0.9" fill="#FFFFFF"/>
        <rect x="31.5" y="31.2" width="11" height="2.3" rx="0.9" fill="#FFFFFF"/>
        <rect x="31.5" y="35.9" width="8.5" height="2.3" rx="0.9" fill="#FFFFFF"/>
      </g>
    </svg>
  `,

  /** 3. Study Time Table — orange circle (#F67500) with stopwatch dial & graduation cap */
  studyTimeTable: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-study"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-study)">
        <circle cx="36" cy="36" r="36" fill="#F67500"/>
        <!-- Flat long shadow -->
        <polygon points="36,15 58,37 72,51 72,72 34,72 17,55" fill="#C45700" opacity="0.55"/>
        <!-- Stopwatch top crown -->
        <rect x="32.5" y="13.5" width="7" height="3" rx="1" fill="#FFFFFF"/>
        <rect x="34.6" y="16" width="2.8" height="3.5" fill="#FFFFFF"/>
        <!-- Stopwatch ring -->
        <circle cx="36" cy="39" r="20.5" fill="none" stroke="#FFFFFF" stroke-width="3.6"/>
        <!-- Clock tick marks -->
        <g stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round">
          <line x1="36" y1="22.5" x2="36" y2="25.5"/>
          <line x1="46.5" y1="25.5" x2="44.8" y2="28"/>
          <line x1="52.5" y1="36" x2="49.5" y2="36"/>
          <line x1="50" y1="47.2" x2="47.6" y2="45.6"/>
          <line x1="25.5" y1="25.5" x2="27.2" y2="28"/>
          <line x1="19.5" y1="36" x2="22.5" y2="36"/>
          <line x1="22" y1="47.2" x2="24.4" y2="45.6"/>
        </g>
        <!-- Small angled side button on stopwatch -->
        <rect x="49.5" y="21" width="4.5" height="2.6" rx="0.8" transform="rotate(42 51.7 22.3)" fill="#FFFFFF"/>
        <!-- White graduation cap inside stopwatch -->
        <polygon points="36,31 23,37 36,43 49,37" fill="#FFFFFF"/>
        <path d="M28.5 39.8 V45.5 C28.5 47.6 31.8 49 36 49 C40.2 49 43.5 47.6 43.5 45.5 V39.8 L36 43.3 Z" fill="#FFFFFF"/>
        <path d="M28.5 39.8 L36 43.3 L43.5 39.8" fill="none" stroke="#F67500" stroke-width="1.1"/>
        <!-- Tassel -->
        <line x1="25" y1="38" x2="25" y2="47.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="25" cy="48.5" r="1.8" fill="#FFFFFF"/>
      </g>
    </svg>
  `,

  /** 4. Graduate student with pencil — teal green circle (#00B887) (reused 3x like original!) */
  gradPencil: (uid) => `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-gp-${uid}"><circle cx="36" cy="36" r="36"/></clipPath>
        <filter id="sh-gp-${uid}" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000000" flood-opacity="0.18"/>
        </filter>
      </defs>
      <g clip-path="url(#clip-gp-${uid})">
        <circle cx="36" cy="36" r="36" fill="#00B887"/>
        <!-- Subtle diagonal shadow -->
        <polygon points="36,15 58,37 72,51 72,72 28,72 18,62" fill="#008C66" opacity="0.45"/>
        <!-- Graduation cap -->
        <polygon points="33,14 19,20.5 33,27 47,20.5" fill="#FFFFFF"/>
        <!-- Tassel on left -->
        <line x1="21" y1="21.5" x2="21" y2="30" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="21" cy="30.5" r="1.5" fill="#FFFFFF"/>
        <!-- Face/head U-shape under cap -->
        <path d="M25.5 25.5 V31.5 C25.5 36.2 28.8 39.2 33 39.2 C37.2 39.2 40.5 36.2 40.5 31.5 V25.5 L33 29 Z" fill="#00B887"/>
        <path d="M26 26.2 V31.5 C26 35.8 29.1 38.6 33 38.6 C36.9 38.6 40 35.8 40 31.5 V26.2" fill="none" stroke="#FFFFFF" stroke-width="2.6"/>
        <!-- Shoulders/robe body -->
        <path d="M16 56 C16 46 21.5 41.2 28.5 40.2 L33 48.5 L37.5 40.2 C44.5 41.2 50 46 50 56 Z" fill="#FFFFFF"/>
        <!-- Small collar V + tie -->
        <polygon points="29.5,40.5 33,46.8 36.5,40.5" fill="#00B887"/>
        <!-- Pencil angled across lower right -->
        <g transform="translate(47.5, 44.5) rotate(45)">
          <rect x="-5" y="-13" width="10" height="22" rx="1" fill="#FFFFFF" stroke="#00B887" stroke-width="2"/>
          <line x1="0" y1="-12" x2="0" y2="8" stroke="#00B887" stroke-width="1.2"/>
          <rect x="-5" y="-16.5" width="10" height="4" rx="1" fill="#FFFFFF" stroke="#00B887" stroke-width="1.6"/>
          <polygon points="-5,9 5,9 0,18" fill="#FFFFFF" stroke="#00B887" stroke-width="2" stroke-linejoin="round"/>
          <polygon points="-2,14.5 2,14.5 0,18" fill="#00B887"/>
        </g>
      </g>
    </svg>
  `,

  /** 5. Student Grades — purple circle (#BE40F1) with checklist card & small graduation cap */
  grades: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-grades"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-grades)">
        <circle cx="36" cy="36" r="36" fill="#BE40F1"/>
        <!-- Flat long shadow -->
        <polygon points="24,18 48,18 72,42 72,72 42,72 24,54" fill="#9226BF" opacity="0.55"/>
        <!-- Graduation cap tilted at top-left of card -->
        <g transform="translate(27,21) rotate(-18)">
          <polygon points="0,-5 -11,0 0,5 11,0" fill="#FFFFFF"/>
          <path d="M-5.5 2.5 V6.2 C-5.5 7.8 -3 8.8 0 8.8 C3 8.8 5.5 7.8 5.5 6.2 V2.5 L0 5 Z" fill="#FFFFFF"/>
          <line x1="-9" y1="0.8" x2="-9" y2="6.8" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round"/>
        </g>
        <!-- Grade sheet rectangle -->
        <rect x="26" y="25" width="22" height="28" rx="1.8" fill="#FFFFFF"/>
        <!-- Bullet dots + lines (5 grade rows) -->
        <g fill="#BE40F1">
          <circle cx="30.5" cy="31" r="1.4"/><rect x="34" y="29.8" width="10.5" height="2.4" rx="1"/>
          <circle cx="30.5" cy="36" r="1.4"/><rect x="34" y="34.8" width="10.5" height="2.4" rx="1"/>
          <circle cx="30.5" cy="41" r="1.4"/><rect x="34" y="39.8" width="10.5" height="2.4" rx="1"/>
          <circle cx="30.5" cy="46" r="1.4"/><rect x="34" y="44.8" width="10.5" height="2.4" rx="1"/>
          <circle cx="30.5" cy="50" r="1.2"/><rect x="34" y="49" width="7.5" height="2" rx="1"/>
        </g>
      </g>
    </svg>
  `,

  /** 6. LMS — mint green circle (#21D0A3) with graduation cap over '@' symbol */
  lms: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-lms"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-lms)">
        <circle cx="36" cy="36" r="36" fill="#21D0A3"/>
        <!-- Flat long shadow -->
        <polygon points="36,18 58,40 72,54 72,72 30,72 19,61" fill="#179E7A" opacity="0.5"/>
        <!-- Wide flat graduation cap angled slightly -->
        <polygon points="35,19 15,28 35,36 55,28" fill="#FFFFFF"/>
        <!-- Tassel on left -->
        <path d="M18.5 29.2 V39" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
        <polygon points="16.5,39 20.5,39 19.6,43 17.4,43" fill="#FFFFFF"/>
        <!-- Cap inner base -->
        <path d="M24 32.5 V36.5 C24 39.2 29 41 35 41 C41 41 46 39.2 46 36.5 V32.5" fill="#21D0A3"/>
        <!-- Bold white '@' symbol right below cap -->
        <text x="38" y="49.5" text-anchor="middle" fill="#FFFFFF"
              font-family="Arial, Helvetica, sans-serif"
              font-size="30" font-weight="800">@</text>
      </g>
    </svg>
  `,

  /** 7. Fee's Application — bright green circle (#00CD5E) with bank check & pen */
  fees: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-fees"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-fees)">
        <circle cx="36" cy="36" r="36" fill="#00CD5E"/>
        <!-- Flat long shadow -->
        <polygon points="18,22 54,22 72,40 72,72 34,72 16,54" fill="#009946" opacity="0.55"/>
        <!-- Check outline card -->
        <rect x="16" y="21" width="40" height="27" rx="3" fill="none" stroke="#FFFFFF" stroke-width="2.6"/>
        <!-- Top check boxes / line details -->
        <rect x="20.5" y="26" width="13" height="2.4" rx="1" fill="#FFFFFF"/>
        <rect x="37" y="26" width="14" height="2.4" rx="1" fill="#FFFFFF"/>
        <rect x="20.5" y="32" width="19" height="4.2" rx="1" fill="#FFFFFF"/>
        <rect x="43" y="32" width="8" height="4.2" rx="1" fill="none" stroke="#FFFFFF" stroke-width="1.8"/>
        <rect x="20.5" y="40.5" width="16" height="2.2" rx="1" fill="#FFFFFF"/>
        <!-- Diagonal pen over check bottom right -->
        <g transform="translate(42, 43) rotate(40)">
          <rect x="-3" y="-11" width="6" height="19" rx="1" fill="#FFFFFF" stroke="#00CD5E" stroke-width="1.8"/>
          <polygon points="-3,8 3,8 0,14" fill="#FFFFFF" stroke="#00CD5E" stroke-width="1.6"/>
          <line x1="0" y1="-10" x2="0" y2="7" stroke="#00CD5E" stroke-width="1.1"/>
        </g>
      </g>
    </svg>
  `,

  /** 8. Attendance Report — mauve/plum circle (#965084) with split smiling person-tie (left) & half-stopwatch (right) */
  attendance: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-att"><circle cx="36" cy="36" r="36"/></clipPath>
        <clipPath id="clip-att-left"><rect x="0" y="0" width="35.5" height="72"/></clipPath>
        <clipPath id="clip-att-right"><rect x="37" y="0" width="35" height="72"/></clipPath>
      </defs>
      <g clip-path="url(#clip-att)">
        <circle cx="36" cy="36" r="36" fill="#965084"/>
        <!-- Flat long shadow -->
        <polygon points="36,15 58,37 72,51 72,72 30,72 17,59" fill="#6F3761" opacity="0.52"/>
        <!-- LEFT HALF: Smiling person head + shirt + tie -->
        <g clip-path="url(#clip-att-left)">
          <circle cx="35.5" cy="27.5" r="9.5" fill="#FFFFFF"/>
          <!-- Eye + smile cutout on left side of face -->
          <circle cx="31.5" cy="25.8" r="1.4" fill="#965084"/>
          <path d="M29.8 30.8 C31.6 32.8 34.1 32.8 35.5 31.8" fill="none" stroke="#965084" stroke-width="1.5" stroke-linecap="round"/>
          <!-- Shoulders / suit -->
          <path d="M18 54 C18 43 24.5 38.5 35.5 38.5 L35.5 54 Z" fill="#FFFFFF"/>
          <!-- Collar notch & necktie cutout -->
          <polygon points="31.5,38.5 35.5,38.5 35.5,43 32.8,41.6" fill="#965084"/>
          <polygon points="35.5,41.2 33.4,43.2 32.6,50.5 35.5,53.2" fill="#965084"/>
        </g>
        <!-- RIGHT HALF: Stopwatch clock -->
        <g clip-path="url(#clip-att-right)">
          <!-- Stopwatch top button & side angled button -->
          <rect x="37" y="15.5" width="4.5" height="3.2" rx="0.8" fill="#FFFFFF"/>
          <rect x="49.5" y="19" width="5" height="2.8" rx="0.8" transform="rotate(42 52 20.4)" fill="#FFFFFF"/>
          <!-- Outer white ring -->
          <circle cx="37" cy="37" r="16.5" fill="none" stroke="#FFFFFF" stroke-width="4.2"/>
          <!-- Center dot + hands -->
          <line x1="37" y1="37" x2="37" y2="25.5" stroke="#FFFFFF" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="37" y1="37" x2="47.5" y2="41.5" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="37" cy="37" r="2.6" fill="#FFFFFF"/>
        </g>
      </g>
    </svg>
  `,

  /** 9. Absent Report — bright orange circle (#FF6600) with people + line chart + clock */
  absent: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-abs"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-abs)">
        <circle cx="36" cy="36" r="36" fill="#FF6600"/>
        <!-- Flat long shadow -->
        <polygon points="36,16 58,38 72,52 72,72 30,72 17,59" fill="#C44D00" opacity="0.55"/>
        <!-- Rising chart arrow/line -->
        <polyline points="17,36 28,26 36,31 48,18" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Two small people silhouettes at lower left -->
        <circle cx="21" cy="39" r="3.4" fill="#FFFFFF"/>
        <path d="M15.5 49 C15.5 45 17.8 43 21 43 C24.2 43 26.5 45 26.5 49 Z" fill="#FFFFFF"/>
        <circle cx="29.5" cy="40.5" r="3" fill="#FFFFFF"/>
        <path d="M24.5 50 C24.5 46.5 26.6 44.5 29.5 44.5 C32.4 44.5 34.5 46.5 34.5 50 Z" fill="#FFFFFF"/>
        <!-- Clock circle on right -->
        <circle cx="44" cy="38.5" r="11.5" fill="#FF6600" stroke="#FFFFFF" stroke-width="3"/>
        <line x1="44" y1="38.5" x2="44" y2="31.8" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="44" y1="38.5" x2="49.2" y2="38.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    </svg>
  `,

  /** 10. University E-mail System — coral red circle (#DF503E) with thin white envelope */
  email: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-email"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-email)">
        <circle cx="36" cy="36" r="36" fill="#DF503E"/>
        <!-- Flat long shadow -->
        <polygon points="18,24 54,24 72,42 72,72 40,72 18,50" fill="#B53C2D" opacity="0.5"/>
        <!-- Envelope outline -->
        <rect x="17" y="23" width="38" height="26" rx="1.5" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
        <polyline points="17.5,23.5 36,38.5 54.5,23.5" fill="none" stroke="#FFFFFF" stroke-width="1.6"/>
        <line x1="17.5" y1="48.5" x2="29.5" y2="33.5" stroke="#FFFFFF" stroke-width="1.4"/>
        <line x1="54.5" y1="48.5" x2="42.5" y2="33.5" stroke="#FFFFFF" stroke-width="1.4"/>
      </g>
    </svg>
  `,

  /** 11. Logfile / Reservation — olive green circle (#7A9149) with white document & yellow pencil */
  logfile: (uid) => `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-log-${uid}"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-log-${uid})">
        <circle cx="36" cy="36" r="36" fill="#7A9149"/>
        <!-- Flat long shadow -->
        <polygon points="22,16 50,16 72,38 72,72 40,72 22,54" fill="#5D7035" opacity="0.55"/>
        <!-- Document sheet -->
        <rect x="21" y="16" width="29" height="39" rx="1.2" fill="#FFFFFF"/>
        <!-- Horizontal text lines on document -->
        <g stroke="#DCDCDC" stroke-width="1.8" stroke-linecap="round">
          <line x1="25" y1="22" x2="46" y2="22"/>
          <line x1="25" y1="27" x2="46" y2="27"/>
          <line x1="25" y1="32" x2="46" y2="32"/>
          <line x1="25" y1="37" x2="46" y2="37"/>
          <line x1="25" y1="42" x2="46" y2="42"/>
          <line x1="25" y1="47" x2="41" y2="47"/>
        </g>
        <!-- Diagonal yellow pencil -->
        <g transform="translate(36, 40) rotate(24)">
          <rect x="-4" y="-15" width="8" height="24" fill="#F5BC00"/>
          <rect x="-4" y="-15" width="2.6" height="24" fill="#FFD43B"/>
          <rect x="1.4" y="-15" width="2.6" height="24" fill="#E0A800"/>
          <!-- Ferrule + Eraser -->
          <rect x="-4" y="-18.5" width="8" height="3.5" fill="#BFC7CC"/>
          <rect x="-4" y="-22" width="8" height="3.5" rx="1" fill="#E87D75"/>
          <!-- Sharpened wood tip + graphite -->
          <polygon points="-4,9 4,9 0,16.5" fill="#F0CBA0"/>
          <polygon points="-1.4,13.8 1.4,13.8 0,16.5" fill="#3B3B3B"/>
        </g>
      </g>
    </svg>
  `,

  /** 12. Timetable Logfile — dark teal blue circle (#0D638B) with calendar grid & diagonal yellow pencil */
  timetableLogfile: `
    <svg viewBox="0 0 72 72" width="72" height="72" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="clip-ttl"><circle cx="36" cy="36" r="36"/></clipPath>
      </defs>
      <g clip-path="url(#clip-ttl)">
        <circle cx="36" cy="36" r="36" fill="#0D638B"/>
        <!-- Flat long shadow -->
        <polygon points="18,19 54,19 72,37 72,72 34,72 18,56" fill="#094866" opacity="0.55"/>
        <!-- Calendar body -->
        <rect x="18" y="18" width="36" height="36" rx="2.5" fill="#FFFFFF"/>
        <!-- Blue header bar -->
        <rect x="18" y="18" width="36" height="8" rx="2.5" fill="#4BA3C7"/>
        <rect x="18" y="22.5" width="36" height="3.5" fill="#4BA3C7"/>
        <!-- Left orange column + grid cells -->
        <rect x="21" y="29" width="6" height="22" fill="#F29F3D"/>
        <rect x="29" y="29" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="37" y="29" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="45" y="29" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="29" y="36.8" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="37" y="36.8" width="6.5" height="6" fill="#4BA3C7" opacity="0.55"/>
        <rect x="45" y="36.8" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="29" y="44.6" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="37" y="44.6" width="6.5" height="6" fill="#DAE5EB"/>
        <rect x="45" y="44.6" width="6.5" height="6" fill="#F29F3D" opacity="0.8"/>
        <!-- Diagonal yellow pencil across calendar -->
        <g transform="translate(36, 40) rotate(56)">
          <rect x="-4" y="-17" width="8" height="27" fill="#F5BC00"/>
          <rect x="-4" y="-17" width="2.5" height="27" fill="#FFD645"/>
          <rect x="1.5" y="-17" width="2.5" height="27" fill="#D99B00"/>
          <rect x="-4" y="-20.5" width="8" height="3.5" fill="#C4CCD1"/>
          <rect x="-4" y="-24" width="8" height="3.5" rx="1" fill="#E87D75"/>
          <polygon points="-4,10 4,10 0,18" fill="#F0CBA0"/>
          <polygon points="-1.5,15 1.5,15 0,18" fill="#333333"/>
        </g>
      </g>
    </svg>
  `,

  /** Sidebar Power / Logout icon — bright blue circle (#0A88FF) with white power symbol */
  powerIcon: `
    <svg viewBox="0 0 28 28" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
      <circle cx="14" cy="14" r="13.5" fill="#0A88FF"/>
      <path d="M18.2 9.4 A6.2 6.2 0 1 1 9.8 9.4" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="14" y1="6.8" x2="14" y2="13.2" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
    </svg>
  `,

  /** Sidebar Gold Key icon — change password */
  keyIcon: `
    <svg viewBox="0 0 28 28" width="26" height="24" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="goldKeyGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFE98A"/>
          <stop offset="50%" stop-color="#F2C94C"/>
          <stop offset="100%" stop-color="#C49102"/>
        </linearGradient>
      </defs>
      <g transform="translate(14,14) rotate(-38)">
        <circle cx="-6.8" cy="0" r="6.2" fill="url(#goldKeyGrad)" stroke="#9A7209" stroke-width="0.6"/>
        <circle cx="-7.8" cy="0" r="2.2" fill="#003F15"/>
        <rect x="-1" y="-1.9" width="13.2" height="3.8" rx="0.9" fill="url(#goldKeyGrad)" stroke="#9A7209" stroke-width="0.5"/>
        <rect x="6.2" y="1.6" width="2.2" height="3.6" fill="url(#goldKeyGrad)"/>
        <rect x="9.6" y="1.6" width="2.2" height="4.6" fill="url(#goldKeyGrad)"/>
      </g>
    </svg>
  `
};
