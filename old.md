* ═══════════════════════════════════════════════════════════════════════════
   CUSTOM SIDEBAR STYLES - Childcare Marketing
   ═══════════════════════════════════════════════════════════════════════════ */

/* Import Google Font - Plus Jakarta Sans (modern, friendly, professional) */
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

/* ─────────────────────────────────────────────────────────────────────────────
   MAIN SIDEBAR CONTAINER
   ───────────────────────────────────────────────────────────────────────────── */
.lead-connector {
  font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
  background: linear-gradient(180deg, 
    #1a365d 0%,      /* Deep navy blue */
    #2b4a7c 35%,     /* Rich blue */
    #1e3a5f 70%,     /* Dark ocean blue */
    #152238 100%     /* Deep midnight */
  ) !important;
  box-shadow: 
    4px 0 24px rgba(0, 0, 0, 0.15),
    inset -1px 0 0 rgba(255, 255, 255, 0.05);
}

/* ─────────────────────────────────────────────────────────────────────────────
   AGENCY LOGO AREA
   ───────────────────────────────────────────────────────────────────────────── */
.agency-logo-container {
  padding: 0.75rem 1rem !important;
  margin-bottom: 1rem !important;
  position: relative;
}

.agency-logo-container::after {
  content: '';
  position: absolute;
  bottom: -0.5rem;
  left: 1rem;
  right: 1rem;
  height: 1px;
  background: linear-gradient(90deg, 
    transparent 0%, 
    rgba(255, 255, 255, 0.15) 50%, 
    transparent 100%
  );
}

.agency-logo {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
  transition: transform 0.3s ease, filter 0.3s ease;
}

.agency-logo:hover {
  transform: scale(1.02);
  filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.25));
}

/* ─────────────────────────────────────────────────────────────────────────────
   LOCATION SWITCHER
   ───────────────────────────────────────────────────────────────────────────── */
#location-switcher-sidbar-v2 {
  background: rgba(255, 255, 255, 0.08) !important;
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  border-radius: 12px !important;
  padding: 0.625rem 0.75rem !important;
  margin: 0 0.75rem 1rem 0.75rem !important;
  transition: all 0.25s ease !important;
  backdrop-filter: blur(8px);
}

#location-switcher-sidbar-v2:hover {
  background: rgba(255, 255, 255, 0.12) !important;
  border-color: rgba(255, 255, 255, 0.18) !important;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.hl_location_icon rect {
  fill: rgba(99, 179, 237, 0.25) !important;
}

.hl_location_icon path {
  stroke: #90cdf4 !important;
}

.hl_switcher-loc-name {
  font-weight: 600 !important;
  font-size: 0.8125rem !important;
  color: #ffffff !important;
  letter-spacing: 0.01em;
}

.hl_switcher-loc-city {
  font-size: 0.6875rem !important;
  color: rgba(255, 255, 255, 0.6) !important;
  letter-spacing: 0.02em;
}

.switcher-caret-holder {
  background: rgba(255, 255, 255, 0.1) !important;
  border-radius: 6px !important;
  padding: 0.25rem !important;
}

.switcher-caret-holder i {
  font-size: 0.5rem !important;
  color: rgba(255, 255, 255, 0.7) !important;
}

/* ─────────────────────────────────────────────────────────────────────────────
   SEARCH BAR
   ───────────────────────────────────────────────────────────────────────────── */
#globalSearchOpener {
  background: rgba(0, 0, 0, 0.2) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  border-radius: 10px !important;
  padding: 0.5rem 0.75rem !important;
  transition: all 0.25s ease !important;
}

#globalSearchOpener:hover {
  background: rgba(0, 0, 0, 0.28) !important;
  border-color: rgba(255, 255, 255, 0.15) !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.search-icon {
  color: rgba(255, 255, 255, 0.5) !important;
  transition: color 0.2s ease;
}

#globalSearchOpener:hover .search-icon {
  color: rgba(255, 255, 255, 0.7) !important;
}

.search-placeholder {
  color: rgba(255, 255, 255, 0.45) !important;
  font-size: 0.8125rem !important;
  font-weight: 500 !important;
}

.search-shortcut {
  background: rgba(255, 255, 255, 0.1) !important;
  color: rgba(255, 255, 255, 0.5) !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  font-weight: 500 !important;
  padding: 0.125rem 0.375rem !important;
  border-radius: 4px !important;
}

#quickActions {
  background: rgba(255, 255, 255, 0.08) !important;
  border-radius: 8px !important;
  transition: all 0.2s ease;
}

#quickActions:hover {
  background: rgba(255, 255, 255, 0.14) !important;
}

/* ─────────────────────────────────────────────────────────────────────────────
   NAVIGATION ITEMS
   ───────────────────────────────────────────────────────────────────────────── */
.hl_nav-header nav a,
.hl_nav-header nav .mkt-menu-list,
.hl_nav-settings nav a {
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  font-size: 0.8125rem !important;
  font-weight: 500 !important;
  letter-spacing: 0.01em !important;
  color: rgba(255, 255, 255, 0.75) !important;
  padding: 0.625rem 0.875rem !important;
  margin: 0.125rem 0.5rem !important;
  border-radius: 10px !important;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
  position: relative !important;
  overflow: hidden !important;
}

/* Subtle left border indicator */
.hl_nav-header nav a::before,
.hl_nav-header nav .mkt-menu-list::before,
.hl_nav-settings nav a::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 0;
  background: linear-gradient(180deg, #63b3ed 0%, #4299e1 100%);
  border-radius: 0 2px 2px 0;
  transition: height 0.25s ease;
}

/* Hover state */
.hl_nav-header nav a:hover,
.hl_nav-header nav .mkt-menu-list:hover,
.hl_nav-settings nav a:hover {
  background: rgba(255, 255, 255, 0.08) !important;
  color: #ffffff !important;
  opacity: 1 !important;
  transform: translateX(2px);
}

.hl_nav-header nav a:hover::before,
.hl_nav-header nav .mkt-menu-list:hover::before,
.hl_nav-settings nav a:hover::before {
  height: 60%;
}

/* Active state */
.hl_nav-header nav a.active,
.hl_nav-header nav a.exact-active,
.hl_nav-header nav a.exact-path-active-class {
  background: linear-gradient(135deg, 
    rgba(66, 153, 225, 0.25) 0%, 
    rgba(99, 179, 237, 0.15) 100%
  ) !important;
  color: #ffffff !important;
  opacity: 1 !important;
  font-weight: 600 !important;
  box-shadow: 
    0 2px 8px rgba(66, 153, 225, 0.2),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.hl_nav-header nav a.active::before,
.hl_nav-header nav a.exact-active::before {
  height: 70%;
  background: linear-gradient(180deg, #90cdf4 0%, #4299e1 100%);
}

/* Nav icons */
.hl_nav-header nav a img,
.hl_nav-header nav .mkt-menu-list i,
.hl_nav-settings nav a img {
  opacity: 0.85;
  transition: all 0.2s ease;
  filter: brightness(1.1);
}

.hl_nav-header nav a:hover img,
.hl_nav-header nav .mkt-menu-list:hover i,
.hl_nav-settings nav a:hover img,
.hl_nav-header nav a.active img {
  opacity: 1;
  filter: brightness(1.2) drop-shadow(0 1px 2px rgba(99, 179, 237, 0.3));
}

/* Font Awesome icons styling */
.hl_nav-header nav .mkt-menu-list i,
.hl_nav-header nav a i {
  font-size: 1rem !important;
  width: 1.25rem !important;
  text-align: center !important;
  color: rgba(255, 255, 255, 0.75) !important;
}

.hl_nav-header nav .mkt-menu-list:hover i,
.hl_nav-header nav a:hover i {
  color: #90cdf4 !important;
}

/* ─────────────────────────────────────────────────────────────────────────────
   DIVIDERS
   ───────────────────────────────────────────────────────────────────────────── */
.divider,
.custom-divider {
  margin: 0.5rem 0.75rem !important;
  padding: 0 !important;
  background: transparent !important;
}

.divider p,
.custom-divider p {
  border-color: rgba(255, 255, 255, 0.08) !important;
  margin: 0.75rem 0 !important;
}

/* ─────────────────────────────────────────────────────────────────────────────
   UNREAD COUNTER BADGE
   ───────────────────────────────────────────────────────────────────────────── */
.unread-counter,
#unread_convo {
  background: linear-gradient(135deg, #f56565 0%, #e53e3e 100%) !important;
  color: #ffffff !important;
  font-size: 0.625rem !important;
  font-weight: 700 !important;
  min-width: 1.25rem !important;
  height: 1.25rem !important;
  padding: 0 0.375rem !important;
  border-radius: 10px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  box-shadow: 
    0 2px 6px rgba(229, 62, 62, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  animation: pulse-badge 2s infinite;
  position: absolute !important;
  right: 0.5rem !important;
}

@keyframes pulse-badge {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* ─────────────────────────────────────────────────────────────────────────────
   SCROLLBAR STYLING
   ───────────────────────────────────────────────────────────────────────────── */
.hl_nav-header::-webkit-scrollbar {
  width: 4px;
}

.hl_nav-header::-webkit-scrollbar-track {
  background: transparent;
}

.hl_nav-header::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 4px;
}

.hl_nav-header::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.25);
}

/* ─────────────────────────────────────────────────────────────────────────────
   SETTINGS NAV (BOTTOM)
   ───────────────────────────────────────────────────────────────────────────── */
.hl_nav-settings {
  padding-top: 0.5rem !important;
  border-top: 1px solid rgba(255, 255, 255, 0.06) !important;
  background: linear-gradient(180deg, 
    transparent 0%, 
    rgba(0, 0, 0, 0.15) 100%
  ) !important;
}

/* ─────────────────────────────────────────────────────────────────────────────
   NAV TITLE TEXT
   ───────────────────────────────────────────────────────────────────────────── */
.nav-title {
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  font-weight: 500 !important;
  letter-spacing: 0.015em !important;
}

/* ─────────────────────────────────────────────────────────────────────────────
   RESPONSIVE ADJUSTMENTS
   ───────────────────────────────────────────────────────────────────────────── */
@media (max-width: 1024px) {
  .lead-connector {
    background: linear-gradient(180deg, 
      #1a365d 0%, 
      #1e3a5f 100%
    ) !important;
  }
}

/* ThemeBuilder CSS Start */
@import url("https://builder.themarketerstoolkit.com/api/dynamic-css?agencyId=ezkbcip");
/* ThemeBuilder CSS End */
/* GHL Login Theme D v2
/* Copyright The Marketer's Toolkit, 2021. Please do not use without permission 
/* TheMarketersToolkit.com */

/* Place this code at the TOP of your Agency Settings -> Custom CSS area */

@import url('https://msg.everypages.com/ghl-login/logintheme-d.css');


@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
:root { /* this overrides the default colors in the base css */
	--main-font: 'Poppins', sans-serif;
	--main-body-bg: #000000;
	--main-body-image: url('https://storage.googleapis.com/msgsndr/jzeyKNLCk9mphaOs5ORD/media/6894b34bdab3550e31172a31.png');
	--main-login-bg: #ffffff;
	--login-logo-width: 200px;
   	--login-logo-height: 75px;
	--login-logo: url('https://storage.googleapis.com/msgsndr/jzeyKNLCk9mphaOs5ORD/media/68946b7c297c8673e7935068.png');
	--login-heading-color: #008cf4;
	--login-input-color: #333333;
	--login-input-bg: transparent;
	--login-input-border: #cccccc;
	--login-error-color: #e72a2e;
	--login-forgot-pass-color: #333333;
	--login-button-bg: #008cf4;
	--login-button-color: #ffffff;
	--login-button-hover-bg: #b9e43e;
	--login-button-hover-color: #ffffff;
	--login-foot-note-color: #333333;
	--login-foot-note-link-color: #008cf4;
/* Extra Footer and/or Header instructions. Leave blank for none. */
    --header-note:'Having trouble logging in or resetting your password? Contact support@goflourish.co'; 
    --header-note-color:#333333;
    --footer-note:'Having trouble logging in or resetting your password? Contact support@goflourish.co';
    --footer-note-color:#333333;    
}