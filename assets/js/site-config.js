/*
 * =====================================================================
 *  SITE SETTINGS: edit this one file to change your contact details.
 * =====================================================================
 *
 *  EMAIL     Your contact email address. It updates every email link
 *            on every page, and it is where the forms send messages.
 *  INQUIRE_EMAIL  Where the "Inquire" buttons on the home page and
 *            the Prices page send people.
 *  FACEBOOK  Your Facebook page address. Leave it as "" to hide the
 *            Facebook links.
 *
 *  Your domain name is not written anywhere in the pages, because all
 *  links are relative. Registering a new domain needs no changes here.
 *
 *  Save the file, then upload it again to replace the old copy:
 *  assets/js/site-config.js
 */
var SITE_CONFIG = {
  EMAIL: "hello@srilakshmiyoga.ca",
  INQUIRE_EMAIL: "hello@srilakshmiyoga.ca",
  FACEBOOK: "http://www.facebook.com/ConnectEmbraceEmpower"
};

/* ---- No need to edit below this line ---- */
(function () {
  var email = SITE_CONFIG.EMAIL;
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    if (a.hasAttribute("data-inquire")) {
      a.href = "mailto:" + (SITE_CONFIG.INQUIRE_EMAIL || email) + "?subject=" + encodeURIComponent("Class inquiry");
      return;
    }
    a.href = "mailto:" + email;
    if (a.textContent.indexOf("@") !== -1) a.textContent = email;
  });
  document.querySelectorAll("form.sly-form").forEach(function (f) {
    f.setAttribute("action", "mailto:" + email);
  });
  document.querySelectorAll("a[data-facebook]").forEach(function (a) {
    if (SITE_CONFIG.FACEBOOK) {
      a.href = SITE_CONFIG.FACEBOOK;
    } else {
      var li = a.closest("li");
      (li || a).style.display = "none";
    }
  });
})();
