/* Rotating testimonials on the home page. Shows one quote at a time and moves on every 7 seconds.
   Without JavaScript all quotes are simply shown one after another. */
(function () {
  var strip = document.querySelector(".t-strip");
  if (!strip) return;
  var quotes = strip.querySelectorAll(".testimonial");
  var dots = strip.querySelector(".t-dots");
  if (quotes.length < 2) return;
  strip.classList.add("js");
  var i = 0, timer;
  quotes.forEach(function (q, n) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", "Show testimonial " + (n + 1));
    b.addEventListener("click", function () { show(n); restart(); });
    dots.appendChild(b);
  });
  function show(n) {
    i = n;
    quotes.forEach(function (q, k) { q.classList.toggle("active", k === n); });
    dots.querySelectorAll("button").forEach(function (b, k) { b.classList.toggle("active", k === n); });
  }
  function restart() {
    clearInterval(timer);
    timer = setInterval(function () { show((i + 1) % quotes.length); }, 7000);
  }
  strip.addEventListener("mouseenter", function () { clearInterval(timer); });
  strip.addEventListener("mouseleave", restart);
  show(0);
  if (!window.matchMedia || !window.matchMedia("(prefers-reduced-motion: reduce)").matches) restart();
})();
