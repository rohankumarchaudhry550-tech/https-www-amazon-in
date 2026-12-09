(function () {
  function getPrefix() {
    var root = document.documentElement.getAttribute("data-root");
    return root !== null ? root : "./";
  }

  function buildDrawer(prefix) {
    if (document.getElementById("stDrawerOverlay")) return;

    var overlay = document.createElement("div");
    overlay.id = "stDrawerOverlay";
    overlay.className = "st-drawer-overlay";
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML =
      '<nav class="st-drawer" role="dialog" aria-modal="true" aria-label="ShopTrack Menu">' +
        '<div class="st-drawer-header">' +
          '<a class="st-drawer-acct" href="' + prefix + 'your-orders/">' +
            '<span>Your Account</span>' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.9">' +
              '<circle cx="12" cy="8" r="4"></circle>' +
              '<path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"></path>' +
            '</svg>' +
          '</a>' +
          '<div>' +
            '<div class="st-drawer-browse-label">Browse</div>' +
            '<div class="st-drawer-browse-title">ShopTrack</div>' +
          '</div>' +
        '</div>' +
        '<div class="st-drawer-body">' +
          '<a class="st-drawer-home" href="' + prefix + 'your-orders/">' +
            '<span>ShopTrack Home</span>' +
            '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f1111" stroke-width="1.9" stroke-linejoin="round">' +
              '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"></path>' +
            '</svg>' +
          '</a>' +
          '<div class="st-drawer-section">' +
            '<div class="st-drawer-section-title">Trending</div>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/?filter=today"><span>Arriving Today</span><span class="st-drawer-pill">9 Dec</span></a>' +
            '<a class="st-drawer-link" href="' + prefix + 'apay-products/gc/claimCode/"><span>ShopPay Rewards</span><span class="st-drawer-pill">₹45,079</span></a>' +
          '</div>' +
          '<div class="st-drawer-section">' +
            '<div class="st-drawer-section-title">Top Categories for You</div>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/?q=kitchen">Home &amp; Kitchen</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/?q=kettle">Appliances &amp; Power</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/?q=shoes">Footwear</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/?q=trolley">Luggage &amp; Travel</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/">See All Orders (7 items)</a>' +
          '</div>' +
          '<div class="st-drawer-section">' +
            '<div class="st-drawer-section-title">Programs &amp; Features</div>' +
            '<a class="st-drawer-link" href="' + prefix + 'apay-products/gc/claimCode/">Today\'s Deals &amp; Vouchers</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'apay-products/gc/claimCode/">ShopPay Balance</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'apay-products/gc/claimCode/">Claim Gift Card / Coupon</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'progress-tracker/package/?track=ship-monday">Track Kettle &amp; Extension Board</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'progress-tracker/package/?track=shoes">Track Walking Shoes</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'progress-tracker/package/?track=ship-wednesday">Track Sink &amp; Mixer</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'progress-tracker/package/?track=cooker">Track Cooker (10 Dec)</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'progress-tracker/package/?track=trolley">Track Trolley Bag (11 Dec)</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/returns/">Returns &amp; Replacements</a>' +
            '<a class="st-drawer-link" href="' + prefix + 'your-orders/order-details/orderid-403-6789412-8984333/">Order #403-6789412-8984333</a>' +
          '</div>' +
        '</div>' +
      '</nav>' +
      '<button type="button" class="st-drawer-close" id="stDrawerCloseBtn" aria-label="Close menu">&times;</button>';

    document.body.appendChild(overlay);

    function openDrawer(e) {
      if (e) e.preventDefault();
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-open-drawer]").forEach(function (btn) {
      btn.addEventListener("click", openDrawer);
    });

    document.getElementById("stDrawerCloseBtn").addEventListener("click", closeDrawer);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeDrawer();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("open")) closeDrawer();
    });
  }

  function wireSearchForms(prefix) {
    document.querySelectorAll("form.st-global-search").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = form.querySelector('input[name="q"]');
        var scope = form.querySelector('select[name="scope"]');
        var q = input ? input.value.trim() : "";
        var sc = scope ? scope.value : "";

        if (!q && sc === "gift-cards") {
          window.location.href = prefix + "apay-products/gc/claimCode/";
          return;
        }
        if (!q && sc === "returns") {
          window.location.href = prefix + "your-orders/returns/";
          return;
        }
        var target = prefix + "your-orders/";
        var qs = [];
        if (q) qs.push("q=" + encodeURIComponent(q));
        else if (sc && sc !== "all") qs.push("filter=" + encodeURIComponent(sc));
        if (qs.length) target += "?" + qs.join("&");
        window.location.href = target;
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var prefix = getPrefix();
    buildDrawer(prefix);
    wireSearchForms(prefix);
  });
})();
