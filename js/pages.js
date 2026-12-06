// ==============================
// COMMON NAVBAR
// ==============================

const header = document.getElementById("site-header");

if (header) {

  header.innerHTML = `

        <div class="navbar">

            <a href="index.html" class="sahulat-logo">

                <span class="sahulat-icon">
                    <i class="fa-solid fa-house"></i>
                </span>

                <span class="sahulat-text">
                    Sahulat<b>.</b>
                </span>

            </a>

            <input type="checkbox" id="toggle">

            <label for="toggle" class="menu-icon">
                <i class="fa-solid fa-bars"></i>
            </label>

            <nav class="links">

                <a href="index.html">Home</a>

                <a href="index.html#services">Services</a>

                <a href="providers.html">Providers</a>

                <a href="index.html#about">About</a>

                <a href="bookings.html">My Bookings</a>

            </nav>

        </div>

    `;

}
// ==============================
// COMMON FOOTER
// ==============================

const footer = document.getElementById("site-footer");

if (footer) {

  footer.classList.add("footer");

  footer.innerHTML = `

        <div class="footer-container">

            <div class="footer-brand">

               <a href="index.html" class="sahulat-logo">

    <span class="sahulat-icon">
        <i class="fa-solid fa-house"></i>
    </span>

    <span class="sahulat-text">
        Sahulat<b>.</b>
    </span>

</a>

                    <span class="logo-icon">
                        <i class="fa-solid fa-house"></i>
                    </span>

                    <span>Sahulat<b>.</b></span>

                </a>

                <p>
                    One app for everyday services.
                    Making life easier for every
                    Pakistani household.
                </p>

            </div>

            <div class="footer-column">

                <h3>Quick Links</h3>

                <a href="../index.html">Home</a>

                <a href="../index.html#about">About Us</a>

                <a href="../pages/providers.html">Find Providers</a>

                <a href="bookings.html">My Bookings</a>

            </div>

            <div class="footer-column">

                <h3>Our Services</h3>

                <a href="../pages/providers.html">Home Services</a>

                <a href="../index.html#services">Health</a>

                <a href="../index.html#services">Bills & Top-ups</a>

                <a href="../index.html#services">Education</a>

            </div>

            <div class="footer-column">

                <h3>Sahulat</h3>

                <p>
                    <i class="fa-solid fa-location-dot"></i>
                    Karachi, Pakistan
                </p>

                <span class="footer-tagline">
                    Simple. Reliable. Convenient.
                </span>

            </div>

        </div>

        <div class="footer-bottom">

            <p>© 2026 Sahulat. All rights reserved.</p>

        </div>

    `;

}


// ==============================
// HELPER FUNCTIONS
// ==============================

function escapeHTML(value) {

  return String(value ?? "").replace(
    /[&<>"']/g,
    character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]
  );

}


function getBookings() {

  const data = JSON.parse(
    localStorage.getItem("sahulatBookings") || "[]"
  );

  return Array.isArray(data) ? data : [];

}


function saveBookings(bookings) {

  localStorage.setItem(
    "sahulatBookings",
    JSON.stringify(bookings)
  );

}


function formatPrice(provider) {

  return `PKR ${Number(provider.priceMin).toLocaleString()}
            - ${Number(provider.priceMax).toLocaleString()}`;

}


function verificationBadge(provider) {

  return provider.verified
    ? `<span class="verified">
               <i class="fa-solid fa-circle-check"></i>
               Verified
           </span>`
    : `<span class="verified unverified">
               Not Verified
           </span>`;

}


function emptyState(message) {

  return `
        <div class="empty-state">

            <i class="fa-solid fa-folder-open"></i>

            <h2>${escapeHTML(message)}</h2>

            <p>
                Explore our services or change your filters.
            </p>

            <a href="providers.html"
               class="primary-btn wide-btn">

                Explore Providers

            </a>

        </div>
    `;

}

// ==============================
// PROVIDER LISTING
// ==============================

function setupProviderList(providers) {

  const providerList =
    document.getElementById("provider-list");

  const search =
    document.getElementById("search");

  const category =
    document.getElementById("category");

  const area =
    document.getElementById("area");

  const count =
    document.getElementById("provider-count");


  // Search from landing page

  const params = new URLSearchParams(
    window.location.search
  );

  search.value = params.get("search") || "";


  function renderProviders() {

    const searchValue =
      search.value.toLowerCase().trim();

    const categoryValue = category.value;

    const areaValue = area.value;


    const filtered = providers.filter(provider => {

      const matchesSearch =
        provider.name.toLowerCase()
          .includes(searchValue) ||

        provider.service.toLowerCase()
          .includes(searchValue);

      const matchesCategory =
        categoryValue === "" ||
        provider.service === categoryValue;

      const matchesArea =
        areaValue === "" ||
        provider.areas.includes(areaValue);

      return matchesSearch &&
        matchesCategory &&
        matchesArea;

    });


    count.textContent =
      `${filtered.length} providers found`;


    if (filtered.length === 0) {

      providerList.innerHTML =
        emptyState("No providers found");

      return;

    }


    providerList.innerHTML = filtered.map(provider => `

            <article class="provider-card">

                <div class="provider-image">

                    <img src="${escapeHTML(provider.image)}"
                         alt="${escapeHTML(provider.service)} services"
                         loading="lazy">

                    ${verificationBadge(provider)}

                </div>

                <div class="provider-content">

                    <h3>${escapeHTML(provider.name)}</h3>

                    <p class="service-name">

                        ${escapeHTML(provider.service)}

                    </p>

                    <p class="rating">

                        <i class="fa-solid fa-star"></i>

                        ${escapeHTML(provider.rating)} / 5

                    </p>

                    <p class="area-text">

                        <i class="fa-solid fa-location-dot"></i>

                        ${escapeHTML(provider.areas.join(", "))}

                    </p>

                    <p class="provider-price">

                        ${formatPrice(provider)}

                    </p>

                    <a href="profile.html?id=${encodeURIComponent(provider.id)}"
                       class="primary-btn wide-btn">

                        View Profile

                        <i class="fa-solid fa-arrow-right"></i>

                    </a>

                </div>

            </article>

        `).join("");

  }


  search.addEventListener("input", renderProviders);

  category.addEventListener("change", renderProviders);

  area.addEventListener("change", renderProviders);

  renderProviders();

}
// ==============================
// PROVIDER PROFILE
// ==============================

function getSelectedProvider(providers) {

  const params = new URLSearchParams(
    window.location.search
  );

  const id = params.get("id");

  return providers.find(
    provider => String(provider.id) === id
  );

}


function setupProfile(providers) {

  const profile =
    document.getElementById("provider-profile");

  const provider = getSelectedProvider(providers);


  if (!provider) {

    profile.innerHTML =
      emptyState("Provider not found");

    return;

  }


  profile.innerHTML = `

        <div class="profile-image">

            <img src="${escapeHTML(provider.image)}"
                 alt="${escapeHTML(provider.service)} services">

        </div>

        <div class="profile-info">

            ${verificationBadge(provider)}

            <h2>${escapeHTML(provider.name)}</h2>

            <p class="service-name">

                ${escapeHTML(provider.service)} Professional

            </p>

            <p class="rating">

                <i class="fa-solid fa-star"></i>

                ${escapeHTML(provider.rating)} / 5

            </p>

            <h3>About This Provider</h3>

            <p class="profile-description">

                ${escapeHTML(provider.description)}

            </p>

            <div class="detail-grid">

                <div class="detail-box">

                    <i class="fa-solid fa-briefcase"></i>

                    <p>Experience</p>

                    <strong>

                        ${escapeHTML(provider.experience)} Years

                    </strong>

                </div>

                <div class="detail-box">

                    <i class="fa-solid fa-location-dot"></i>

                    <p>Areas Served</p>

                    <strong>

                        ${escapeHTML(provider.areas.join(", "))}

                    </strong>

                </div>

            </div>

            <div class="price-box">

                <p class="muted">Estimated Price Range</p>

                <h3>${formatPrice(provider)}</h3>

                <p class="muted">

                    Final price depends on the
                    actual service requirements.

                </p>

                <a href="booking.html?id=${encodeURIComponent(provider.id)}"
                   class="primary-btn wide-btn">

                    Book Now

                    <i class="fa-solid fa-arrow-right"></i>

                </a>

            </div>

        </div>

    `;

}

// ==============================
// BOOKING FORM
// ==============================

function setupBooking(providers) {

  const provider = getSelectedProvider(providers);

  const form = document.getElementById("booking-form");

  const summary = document.getElementById("booking-summary");

  const message = document.getElementById("form-message");

  const dateInput = document.getElementById("date");

  const areaInput = document.getElementById("booking-area");

  const button = form.querySelector('button[type="submit"]');


  // Error Message Function

  function showError(text) {

    message.className = "error-message";

    message.textContent = text;

  }


  // Check Selected Provider

  form.hidden = false;

  if (!provider) {

    button.disabled = true;

    showError("Please select a provider before booking.");

    summary.innerHTML =
      emptyState("Please select a provider");

    return;

  }


  // Enable Booking Button

  button.disabled = false;


  // Load Provider Areas

  areaInput.innerHTML =
    '<option value="">Select Your Area</option>';

  provider.areas.forEach(area => {

    const option = document.createElement("option");

    option.value = area;

    option.textContent = area;

    areaInput.appendChild(option);

  });


  // Set Minimum Booking Date

  const now = new Date();

  const today =
    now.getFullYear() + "-" +
    String(now.getMonth() + 1).padStart(2, "0") + "-" +
    String(now.getDate()).padStart(2, "0");

  dateInput.min = today;


  // Provider Summary

  summary.innerHTML = `

        <h2>Booking Summary</h2>

        <img src="${escapeHTML(provider.image)}"
             alt="${escapeHTML(provider.service)}">

        ${verificationBadge(provider)}

        <h3>${escapeHTML(provider.name)}</h3>

        <p class="service-name">

            ${escapeHTML(provider.service)}

        </p>

        <p class="rating">

            <i class="fa-solid fa-star"></i>

            ${escapeHTML(provider.rating)}

        </p>

        <div class="summary-price">

            <p class="muted">Estimated Price</p>

            <strong>${formatPrice(provider)}</strong>

        </div>

    `;


  // Submit Booking

  form.addEventListener("submit", function(event) {

    event.preventDefault();

    console.log("Booking button clicked");


    const name =
      document.getElementById("name").value.trim();

    const phone =
      document.getElementById("phone").value.trim();

    const area = areaInput.value;

    const date = dateInput.value;

    const timeInput =
      document.getElementById("time");

    const time = timeInput.value;

    const notes =
      document.getElementById("notes").value.trim();


    // Name Validation

    if (name.length < 2 || name.length > 80) {

      showError("Please enter a valid full name.");

      return;

    }


    // Phone Validation

    if (!/^03[0-9]{9}$/.test(phone)) {

      showError("Enter a valid 11-digit phone number.");

      return;

    }


    // Area Validation

    if (!provider.areas.includes(area)) {

      showError("Please select a valid service area.");

      return;

    }


    // Date Validation

    if (!date || date < dateInput.min) {

      showError("Please select a valid booking date.");

      return;

    }


    // Time Validation

    if (!time || !Array.from(timeInput.options)
      .some(option => option.value === time)) {

      showError("Please select a time slot.");

      return;

    }


    // Notes Validation

    if (notes.length > 500) {

      showError("Notes cannot exceed 500 characters.");

      return;

    }


    // Create Booking Object

    const booking = {

      id: Date.now().toString(),

      providerId: provider.id,

      providerName: provider.name,

      service: provider.service,

      customerName: name,

      phone: phone,

      area: area,

      date: date,

      time: time,

      notes: notes,

      price: formatPrice(provider),

      status: "Pending"

    };


    // Save Booking in Local Storage

    try {

      const bookings = JSON.parse(
        localStorage.getItem("sahulatBookings") || "[]"
      );

      bookings.push(booking);

      localStorage.setItem(
        "sahulatBookings",
        JSON.stringify(bookings)
      );

    } catch (error) {

      showError("Booking could not be saved.");

      console.error(error);

      return;

    }


    // Success Message

    message.className = "success-message";

    message.textContent =
      "Booking saved successfully! Status: Pending. Redirecting...";


    // Reset Form

    form.reset();

    button.disabled = true;

    button.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            Booking Successful
        `;


    // Show My Bookings Button

    document.getElementById(
      "view-bookings"
    ).hidden = false;


    // Redirect to My Bookings

    setTimeout(function() {

      window.location.href = "bookings.html";

    }, 1500);

  });

}

// ==============================
// MY BOOKINGS
// ==============================

function setupBookings() {

  const list =
    document.getElementById("booking-list");

  const filter =
    document.getElementById("status-filter");


  function renderBookings() {

    let bookings;

    try {

      bookings = getBookings();

    } catch (error) {

      list.innerHTML =
        emptyState("Unable to read saved bookings");

      return;

    }


    // Statistics

    document.getElementById(
      "total-count"
    ).textContent = bookings.length;


    document.getElementById(
      "pending-count"
    ).textContent = bookings.filter(
      booking => booking.status === "Pending"
    ).length;


    document.getElementById(
      "confirmed-count"
    ).textContent = bookings.filter(
      booking => booking.status === "Confirmed"
    ).length;


    document.getElementById(
      "completed-count"
    ).textContent = bookings.filter(
      booking => booking.status === "Completed"
    ).length;


    // Status Filter

    const filtered = bookings.filter(booking => {

      return filter.value === "" ||
        booking.status === filter.value;

    });


    if (filtered.length === 0) {

      list.innerHTML =
        emptyState("No bookings found");

      return;

    }


    list.innerHTML = filtered.slice().reverse()
      .map(booking => {

        const allowedStatuses = [
          "Pending",
          "Confirmed",
          "Completed",
          "Cancelled"
        ];

        const status = allowedStatuses.includes(
          booking.status
        ) ? booking.status : "Pending";


        return `

                    <article class="booking-card">

                        <div class="booking-icon">

                            <i class="fa-solid fa-calendar-check"></i>

                        </div>

                        <div class="booking-info">

                            <h3>

                                ${escapeHTML(booking.service)}

                            </h3>

                            <p>

                                Provider:
                                ${escapeHTML(booking.providerName)}

                            </p>

                            <p>

                                <i class="fa-solid fa-location-dot"></i>

                                ${escapeHTML(booking.area)}

                            </p>

                            <p>

                                <i class="fa-solid fa-calendar"></i>

                                ${escapeHTML(booking.date)}

                                |

                                ${escapeHTML(booking.time)}

                            </p>

                            <strong>

                                ${escapeHTML(booking.price)}

                            </strong>

                        </div>

                        <div class="booking-actions">

                            <span class="status ${status.toLowerCase()}">

                                ${status}

                            </span>

                            ${status === "Pending" ? `

                                <button class="cancel-btn"
                                        data-id="${escapeHTML(booking.id)}">

                                    Cancel Booking

                                </button>

                            ` : ""}

                        </div>

                    </article>

                `;

      }).join("");

  }


  // Cancel Booking

  list.addEventListener("click", function(event) {

    const button = event.target.closest(".cancel-btn");

    if (!button) return;

    const confirmed = confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;


    try {

      const bookings = getBookings();

      const booking = bookings.find(
        item => item.id === button.dataset.id
      );

      if (booking && booking.status === "Pending") {

        booking.status = "Cancelled";

        saveBookings(bookings);

        renderBookings();

      }

    } catch (error) {

      alert("Unable to update booking.");

    }

  });


  filter.addEventListener("change", renderBookings);

  renderBookings();

}

// ==============================
// INITIALIZE WEBSITE
// ==============================

async function initializeWebsite() {

  // My Bookings Page
  if (document.getElementById("booking-list")) {
    setupBookings();
    return;
  }

  try {

    const response = await fetch("../js/providers.json");

    if (!response.ok) {
      throw new Error("JSON Error: " + response.status);
    }

    const data = await response.json();

    console.log("Original Data:", data);

    const images = {
      "Plumber": "../img/Plumber.png",
      "Deep Cleaning": "../img/cleaning.png",
      "Electrician": "../img/electrician.png",
      "Carpenter": "../img/carpenter.png",
      "AC Repair": "../img/Ac.png",
      "Pest Control": "../img/pest.png"
    };

    const providers = data

      .filter(p => p.category === "Home Services")

      .map(p => ({
        id: p.provider_id,
        name: p.provider_name,
        service: p.service_name,
        category: p.category,
        rating: p.rating_avg,
        verified: p.verified,
        experience: p.years_experience,
        priceMin: p.min_price_pkr,
        priceMax: p.max_price_pkr,

        areas: p.areas_served
          .split(";")
          .map(area => area.trim()),

        image: images[p.service_name]
          || "../img/home.png",

        description:
          `${p.service_name} provider with
                    ${p.years_experience} years of experience.`
      }));

    console.log("Filtered Providers:", providers);


    // Provider Listing Page

    if (document.getElementById("provider-list")) {
      setupProviderList(providers);
    }


    // Profile Page

    if (document.getElementById("provider-profile")) {
      setupProfile(providers);
    }


    // Booking Page

    if (document.getElementById("booking-form")) {
      setupBooking(providers);
    }

  } catch (error) {

    console.error(error);

    const container = document.querySelector(
      "#provider-list, #provider-profile, #booking-summary"
    );

    if (container) {
      container.textContent = "Error: " + error.message;
    }

    const form = document.getElementById("booking-form");

    if (form) {
      form.hidden = false;

      form.querySelector("button[type='submit']").disabled = true;
    }

  }

}

initializeWebsite();
