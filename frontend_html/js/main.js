// main.js - Common logic for all pages

// Header HTML Template
const headerTemplate = `
  <div class="header-container">
    <div class="header-left">
      <a href="index.html" class="logo" style="text-decoration: none;">
        <h1 style="color: #fc8019; font-size: 1.8rem; font-weight: 900; letter-spacing: -1px; margin: 0;">QuickBite</h1>
      </a>
      <div class="location-selector">
        <i class="fas fa-map-marker-alt location-icon"></i>
        <span id="current-location-text" style="font-weight: 600; font-size: 0.9rem; color: var(--quickbite-black); margin-left: 0.5rem;">Detecting location...</span>
        <!-- Hidden select to maintain compatibility if needed, but disabled -->
        <select class="location-dropdown" id="location-select" style="display: none;" disabled>
          <option value="">Detecting...</option>
        </select>
      </div>
    </div>
    
    <nav class="nav-links">
      <a href="index.html" class="nav-link" id="nav-home">
        <i class="fas fa-home"></i> Home
      </a>
      <a href="search.html" class="nav-link" id="nav-search">
        <i class="fas fa-search"></i> Search
      </a>
      <a href="tracking.html" class="nav-link" id="nav-tracking">
        <i class="fas fa-map-marker-alt"></i> Tracking
      </a>
      <a href="account.html" class="nav-link" id="nav-account">
        <i class="fas fa-user"></i> Account
      </a>
      <a href="cart.html" class="cart-link" id="nav-cart">
        <div class="cart-icon-wrapper">
          <i class="fas fa-shopping-basket"></i>
          <span class="cart-count" id="cart-count">0</span>
        </div>
        <span class="cart-text">Cart</span>
      </a>
    </nav>
  </div>
  
  <nav class="mobile-bottom-nav">
    <a href="index.html" class="mobile-nav-item" id="mobile-home">
      <i class="fas fa-home"></i>
      <span>HOME</span>
    </a>
    <a href="search.html" class="mobile-nav-item" id="mobile-search">
      <i class="fas fa-search"></i>
      <span>SEARCH</span>
    </a>
    <a href="cart.html" class="mobile-nav-item" id="mobile-cart">
      <div class="mobile-cart-icon">
        <i class="fas fa-shopping-basket"></i>
        <span class="mobile-cart-badge" id="mobile-cart-count">0</span>
      </div>
      <span>CART</span>
    </a>
    <a href="account.html" class="mobile-nav-item" id="mobile-account">
      <i class="fas fa-user"></i>
      <span>ACCOUNT</span>
    </a>
  </nav>
`;

// Footer HTML Template
const footerTemplate = `
  <section class="app-download">
    <div class="app-content">
      <div class="app-text">
        <h2>For better experience, download the QuickBite app now</h2>
        <div class="app-buttons">
          <a href="#" class="app-btn">
            <img src="https://res.cloudinary.com/quickbite/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-AppStore_pw0t7w" alt="App Store">
          </a>
          <a href="#" class="app-btn">
            <img src="https://res.cloudinary.com/quickbite/image/upload/fl_lossy,f_auto,q_auto,w_200,h_65/icon-GooglePlay_1_z9jge6" alt="Google Play">
          </a>
        </div>
      </div>
    </div>
  </section>
  <div class="footer-main">
    <div class="footer-container">
      <div class="footer-section">
        <h2 style="color: #ffffff; font-size: 1.8rem; font-weight: 900; letter-spacing: -1px; margin-bottom: 1.5rem;">QuickBite</h2>
        <p style="color: #808080;">© 2024 QuickBite Technologies</p>
      </div>
      <div class="footer-section">
        <h3>Company</h3>
        <ul>
          <li><a href="about.html">About us</a></li>
          <li><a href="team.html">Team</a></li>
          <li><a href="careers.html">Careers</a></li>
          <li><a href="offers.html">QuickBite One</a></li>
          <li><a href="offers.html">QuickBite Instamart</a></li>
          <li><a href="offers.html">QuickBite Genie</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>Contact us</h3>
        <ul>
          <li><a href="help.html">Help & Support</a></li>
          <li><a href="partner.html">Partner with us</a></li>
          <li><a href="ride.html">Ride with us</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>Legal</h3>
        <ul>
          <li><a href="terms.html">Terms & Conditions</a></li>
          <li><a href="privacy.html">Privacy Policy</a></li>
          <li><a href="cookie.html">Cookie Policy</a></li>
        </ul>
      </div>
    </div>
  </div>
`;

document.addEventListener('DOMContentLoaded', () => {
    // Inject Header and Footer
    const headerPlaceholder = document.getElementById('header-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');

    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = headerTemplate;
        highlightActiveLink();
        getUserLocation();
    }
    if (footerPlaceholder) footerPlaceholder.innerHTML = footerTemplate;

    // Cart Logic
    updateCartDisplay();
});

async function getUserLocation() {
    const locationText = document.getElementById('current-location-text');
    if (!navigator.geolocation) {
        locationText.textContent = "Geolocation not supported";
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
            // Using free Nominatim API for reverse geocoding
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`);
            const data = await response.json();
            const city = data.address.city || data.address.town || data.address.village || data.address.state || "Unknown Location";
            const fullAddress = `${city}, ${data.address.state || ''}`.trim().replace(/,$/, '');
            
            locationText.textContent = fullAddress;
            localStorage.setItem('userCity', city);
            localStorage.setItem('userLat', latitude);
            localStorage.setItem('userLng', longitude);
            
            // Dispatch custom event so other scripts can react
            window.dispatchEvent(new CustomEvent('locationDetected', { detail: { city, fullAddress, latitude, longitude } }));
        } catch (error) {
            console.error("Geocoding failed:", error);
            locationText.textContent = "Error detecting city";
        }
    }, (error) => {
        console.warn("Location permission denied:", error.message);
        locationText.textContent = "Permission denied";
        // Default for testing if permission denied
        localStorage.setItem('userCity', 'Bangalore'); 
    });
}

function highlightActiveLink() {
    const path = window.location.pathname;
    const page = path.split("/").pop();
    
    // Desktop Nav
    if (page === 'index.html' || page === '') document.getElementById('nav-home')?.classList.add('active');
    if (page === 'search.html') document.getElementById('nav-search')?.classList.add('active');
    if (page === 'tracking.html') document.getElementById('nav-tracking')?.classList.add('active');
    if (page === 'account.html') document.getElementById('nav-account')?.classList.add('active');
    if (page === 'cart.html') document.getElementById('nav-cart')?.classList.add('active');

    // Mobile Nav
    if (page === 'index.html' || page === '') document.getElementById('mobile-home')?.classList.add('active');
    if (page === 'search.html') document.getElementById('mobile-search')?.classList.add('active');
    if (page === 'cart.html') document.getElementById('mobile-cart')?.classList.add('active');
    if (page === 'account.html') document.getElementById('mobile-account')?.classList.add('active');
}

function updateCartDisplay() {
    const cart = JSON.parse(localStorage.getItem('cart')) || { items: [], totalItems: 0 };
    const cartCountElement = document.getElementById('cart-count');
    const mobileCartCountElement = document.getElementById('mobile-cart-count');

    if (cartCountElement) cartCountElement.textContent = cart.totalItems;
    if (mobileCartCountElement) {
        mobileCartCountElement.textContent = cart.totalItems;
        mobileCartCountElement.style.display = cart.totalItems > 0 ? 'flex' : 'none';
    }
}

// Global function to update cart display from other scripts
window.updateCartDisplay = updateCartDisplay;
