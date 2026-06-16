const SUPABASE_URL = "https://fjupcxenqesqmiwpuntb.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZqdXBjeGVucWVzcW1pd3B1bnRiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NDQ5ODQsImV4cCI6MjA5NzEyMDk4NH0.duMC89xb9aRW1i9RXDGB6XPRlXTugIolDCbT1O_GoZ8";

const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const karta = L.map("map").setView([59.332, 18.065], 13);

L.tileLayer(
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
  {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
    maxZoom: 19,
  }
).addTo(karta);

(async () => {
  const { data, error } = await db.from("gyms").select("namn, lat, lng");

  if (error) {
    console.error("Kunde inte hämta utegym:", error.message);
    return;
  }

  data.forEach(({ namn, lat, lng }) => {
    L.marker([lat, lng])
      .addTo(karta)
      .bindPopup(namn);
  });
})();
