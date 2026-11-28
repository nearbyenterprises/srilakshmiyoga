/*
 * Sri Lakshmi Yoga — form handling for a static site.
 *
 * A static website cannot send email by itself. There are two modes:
 *
 * 1) Default (FORM_ENDPOINT left empty): when a visitor presses Submit, their
 *    own email program opens with a message to you that already contains all
 *    their answers. They just press Send.
 *
 * 2) Recommended: create a free form at https://formspree.io (or a similar
 *    service such as Basin or Getform), copy the endpoint URL it gives you,
 *    e.g. "https://formspree.io/f/abcdwxyz", and paste it below. Submissions
 *    then arrive in your inbox directly, without the visitor's email program.
 */
var FORM_ENDPOINT = "";
// The email address comes from assets/js/site-config.js. Change it there, not here.
function formEmail() { return (window.SITE_CONFIG && SITE_CONFIG.EMAIL) || "hello@srilakshmiyoga.ca"; }

(function () {
  function collect(form) {
    var lines = [];
    var fields = form.querySelectorAll("[data-label]");
    fields.forEach(function (wrap) {
      var label = wrap.getAttribute("data-label");
      var values = [];
      wrap.querySelectorAll("input, select, textarea").forEach(function (el) {
        if ((el.type === "radio" || el.type === "checkbox")) {
          if (el.checked) values.push(el.value);
        } else if (el.value.trim()) {
          values.push(el.value.trim());
        }
      });
      lines.push(label + ": " + (values.length ? values.join(", ") : "-"));
    });
    return lines;
  }

  function validateGroups(form) {
    var ok = true;
    form.querySelectorAll("fieldset[data-required]").forEach(function (fs) {
      var any = fs.querySelector("input:checked");
      fs.querySelector("legend").style.color = any ? "" : "#d8164a";
      if (!any) ok = false;
    });
    return ok;
  }

  document.querySelectorAll("form.sly-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      if (!validateGroups(form)) {
        status.textContent = "Please answer the questions marked in pink.";
        status.classList.add("show");
        return;
      }
      var subject = form.getAttribute("data-subject") || "Website message";
      var lines = collect(form);

      if (FORM_ENDPOINT) {
        var data = new FormData(form);
        data.append("_subject", subject);
        fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) {
            if (!r.ok) throw new Error("bad status");
            form.reset();
            status.textContent = "Thank you! Your message has been sent. We will get back to you soon.";
            status.classList.add("show");
          })
          .catch(function () {
            status.textContent = "Sorry, something went wrong. Please email us at " + formEmail() + ".";
            status.classList.add("show");
          });
        return;
      }

      var body = lines.join("\n");
      window.location.href = "mailto:" + formEmail() +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      status.textContent = "Your email program should now open with your answers filled in. Please press Send there. If nothing happened, email us at " + formEmail() + ".";
      status.classList.add("show");
    });
  });
})();
