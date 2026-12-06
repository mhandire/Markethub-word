const STORAGE_KEY = "markethub_world_listings";

const icons = {
  Electronics: "📱",
  Fashion: "👕",
  Home: "🏠",
  Vehicles: "🚗",
  Services: "🛠️",
  Other: "📦"
};

let listings = [];

try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  listings = Array.isArray(saved) ? saved : [];
} catch {
  listings = [];
}

const searchInput = document.getElementById("search");
const countryFilter = document.getElementById("country");
const categoryFilter = document.getElementById("category");
const listingsContainer = document.getElementById("listings");

function saveListings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function renderListings() {
  const search = searchInput.value.toLowerCase().trim();
  const country = countryFilter.value;
  const category = categoryFilter.value;

  const filtered = listings.filter(item => {
    const matchesSearch =
      item.title.toLowerCase().includes(search) ||
      item.city.toLowerCase().includes(search);

    const matchesCountry =
      !country || item.country === country;

    const matchesCategory =
      !category || item.category === category;

    return matchesSearch && matchesCountry && matchesCategory;
  });

  if (filtered.length === 0) {
    listingsContainer.innerHTML =
      '<div class="empty">🔎 No products found. Try another search.</div>';
    return;
  }

  listingsContainer.innerHTML = filtered.map(item => {
    const number = item.whatsapp.replace(/\D/g, "");
    const validNumber = /^\d{8,15}$/.test(number);

    const whatsappLink = validNumber
      ? `https://wa.me/${number}`
      : "";

    return `
      <article class="product-card">
        <div class="product-icon">
          ${icons[item.category] || "📦"}
        </div>

        <h3>${safeText(item.title)}</h3>

        <div class="product-price">
          ${safeText(item.currency)} ${safeText(item.price)}
        </div>

        <p class="product-info">
          ${safeText(item.category)}<br>
          📍 ${safeText(item.city)}, ${safeText(item.country)}
        </p>

        ${
          validNumber
            ? `<a href="${whatsappLink}" target="_blank"
                 rel="noopener noreferrer">Chat with seller</a>`
            : `<p class="product-info">Seller contact unavailable</p>`
        }
      </article>
    `;
  }).join("");
}

// Search and filters
searchInput.addEventListener("input", renderListings);
countryFilter.addEventListener("change", renderListings);
categoryFilter.addEventListener("change", renderListings);

// Publish products
document.getElementById("listingForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const price = document.getElementById("price").value.trim();
  const currency = document.getElementById("currency").value;
  const category = document.getElementById("newCategory").value;
  const city = document.getElementById("city").value.trim();
  const country = document.getElementById("newCountry").value;
  const whatsapp = document.getElementById("whatsapp").value.trim();

  if (!title || !price || !city || !whatsapp) {
    alert("Please complete all product details.");
    return;
  }

  if (!/^\d+(\.\d{1,2})?$/.test(price) || Number(price) <= 0) {
    alert("Please enter a valid price.");
    return;
  }

  const number = whatsapp.replace(/\D/g, "");

  if (!/^\d{8,15}$/.test(number)) {
    alert("Enter a valid WhatsApp number with country code.");
    return;
  }

  const newListing = {
    id: Date.now(),
    title,
    price,
    currency,
    category,
    city,
    country,
    whatsapp: number
  };

  listings.unshift(newListing);
  saveListings();

  this.reset();

  searchInput.value = "";
  countryFilter.value = "";
  categoryFilter.value = "";

  renderListings();

  alert("🎉 Your product has been published on this device!");

  document.getElementById("listings").scrollIntoView({
    behavior: "smooth"
  });
});

// Advertising enquiries
document.getElementById("adForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const business = document.getElementById("business").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("adMessage").value.trim();

  if (!business || !email) {
    alert("Please enter your business name and email.");
    return;
  }

  alert(
    "Thank you for your interest in advertising with MarketHub World! " +
    "This prototype does not send enquiries online yet."
  );

  this.reset();
});

// Load saved products
renderListings();

const SUPABASE_URL = "https://zrcicapmnqglgdrhreac.supabase.co";
const SUPABASE_KEY = "PASTE_YOUR_PUBLISHABLE_KEY_HERE";

async function testSupabaseConnection() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/products?select=*`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    alert("MarketHub World connected successfully!");
  } catch (error) {
    alert("Connection failed: " + error.message);
  }
}

testSupabaseConnection();
