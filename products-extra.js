/* Adds two more products — Flexible Metal Hose and Rubber Expansion Joint —
   to the "All Products" grid on /projects. The grid is React-rendered from
   compiled data, so we inject the extra cards as siblings after hydration
   and re-add them if React re-renders (MutationObserver), matching the
   existing card markup. Images are the client's own photos on Cloudinary. */
(function () {
  if (!/^\/(projects)(\/|$|\.html)/.test(location.pathname)) return;

  var EXTRA = [
    {
      name: "Flexible Metal Hose",
      img: "/assets/real-photos/hq-hose.jpg",
      alt: "Braided stainless steel flexible metal hose with threaded end fittings",
      sub: "Braided stainless steel",
      desc: "Corrugated stainless hose with stainless braid, absorbing vibration, misalignment and thermal movement in pump and piping connections."
    },
    {
      name: "Rubber Expansion Joint",
      img: "https://res.cloudinary.com/kbig7iit/image/upload/e_upscale,f_auto,q_auto:best,c_limit,w_1600/v1796126257/mb-website/client-supplied/rubber-expansion-joint-1.jpg",
      alt: "Flanged rubber expansion joint (rubber bellow)",
      sub: "Flanged rubber bellow",
      desc: "Flexible rubber bellows for low-pressure water, effluent and HVAC lines — absorbing noise, vibration and movement between flanges."
    }
  ];

  function cardHTML(p) {
    return (
      '<a data-cursor="View" class="group block mbr-extra-product" href="/contact">' +
        '<div class="overflow-hidden relative aspect-[4/5] bg-paper-light">' +
          '<div class="relative h-full w-full">' +
            '<img alt="' + p.alt + '" loading="lazy" decoding="async" ' +
              'class="object-cover transition-transform duration-1000 ease-[var(--ease-out)] group-hover:scale-[1.05]" ' +
              'src="' + p.img + '" style="position:absolute;height:100%;width:100%;inset:0;color:transparent">' +
          '</div>' +
        '</div>' +
        '<div class="mt-3 flex items-start justify-between gap-4">' +
          '<div>' +
            '<h3 class="text-lead">' + p.name + '</h3>' +
            '<p class="mt-0.5 text-small text-graphite">' + p.sub + '</p>' +
            '<p class="mbr-card-desc">' + p.desc + '</p>' +
          '</div>' +
          '<span aria-hidden="true" class="mt-1.5 overflow-hidden">' +
            '<svg viewBox="0 0 12 12" class="size-3.5" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 10 10 2M4 2h6v6"></path></svg>' +
          '</span>' +
        '</div>' +
      '</a>'
    );
  }

  function ensure() {
    var grid = document.querySelector('div[class*="l:grid-cols-4"][class*="gap-y-14"]');
    if (!grid) return;
    if (!grid.querySelector(".mbr-extra-product")) {
      EXTRA.forEach(function (p) {
        grid.insertAdjacentHTML("beforeend", cardHTML(p));
      });
    }
    // Bump the "All Products (6)" count to include the two extras.
    var heads = document.querySelectorAll("h2");
    for (var i = 0; i < heads.length; i++) {
      if (/All Products/.test(heads[i].textContent)) {
        var span = heads[i].querySelector("span span") || heads[i].querySelector("span");
        var m = heads[i].textContent.match(/\((\d+)\)/);
        if (m && heads[i].getAttribute("data-mbr-bumped") !== "1") {
          var base = parseInt(m[1], 10);
          if (base < 8) {
            heads[i].innerHTML = heads[i].innerHTML.replace("(" + base + ")", "(" + (base + EXTRA.length) + ")");
            heads[i].setAttribute("data-mbr-bumped", "1");
          }
        }
        break;
      }
    }
  }

  function start() {
    ensure();
    var grid = document.querySelector('div[class*="l:grid-cols-4"][class*="gap-y-14"]') || document.body;
    var pending = false;
    var mo = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; ensure(); }, 250);
    });
    mo.observe(grid, { childList: true });
    var n = 0, iv = setInterval(function () { ensure(); if (++n > 20) clearInterval(iv); }, 500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(start, 600); });
  else setTimeout(start, 600);
})();
