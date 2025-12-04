document.addEventListener("DOMContentLoaded", async () => {
  const shop = window.__SHOP_DOMAIN__;
  console.log("Free Shipping Bar JS Loaded before fetch");

  if (!shop) return;

  // 1️⃣ Fetch saved settings from your backend API
  const response = await fetch(
    `${window.SHOPIFY_APP_URL}/shipping-bar/settings?shop=${shop}`,
  );

  const settings = await response.json();
  console.log("Free Shipping Bar JS Loaded after fetch");

  // If no settings found → exit
  if (!settings || Object.keys(settings).length === 0) return;

  // 2️⃣ Build the bar HTML dynamically
  const barContainer = document.getElementById("free-shipping-bar");

  if (!barContainer) return;

  barContainer.innerHTML = `
    <div id="fsb-bar" style="
        background-color: ${settings.bgColor};
        color: ${settings.TextColor};
        padding: 12px;
        text-align: center;
        font-size: 16px;
    ">
      ${settings.initialMessage}
    </div>
  `;

  // 3️⃣ After initial render → check cart progress
  updateCartProgress(settings);
});

// 4️⃣ Cart logic (AJAX Cart API)
async function updateCartProgress(settings) {
  try {
    const cartResponse = await fetch("/cart.js");
    const cart = await cartResponse.json();

    const subtotal = cart.items_subtotal_price / 100;
    const goal = settings.number;

    const bar = document.getElementById("fsb-bar");
    if (!bar) return;

    if (subtotal < goal) {
      const remaining = goal - subtotal;
      bar.textContent = settings.progressMessage.replace(
        "{{amount}}",
        remaining,
      );
    } else {
      bar.textContent = settings.goalAchievedMessage;
    }
  } catch (error) {
    console.error("Failed to update cart progress", error);
  }
}
