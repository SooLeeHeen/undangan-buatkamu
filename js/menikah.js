// =====================
// Hamburger menu
// =====================
document.addEventListener("DOMContentLoaded", function() {
  var $navbarBurgers = Array.prototype.slice.call(
    document.querySelectorAll(".navbar-burger"),
    0
  );

  if ($navbarBurgers.length > 0) {
    $navbarBurgers.forEach(function($el) {
      $el.addEventListener("click", function() {
        var target = $el.dataset.target;
        var $target = document.getElementById(target);

        if ($target) {
          $el.classList.toggle("is-active");
          $target.classList.toggle("is-active");
        }
      });
    });
  }
});


// =====================
// Smooth Anchor Scrolling
// =====================
$(document).on("click", 'a[href^="#"]', function(event) {
  event.preventDefault();
  let target = $($.attr(this, "href"));
  if (target.length) {
    $("html, body").animate(
      { scrollTop: target.offset().top },
      500
    );
  }
});


// =====================
// Scroll To Top Button (auto disable if missing)
// =====================
window.onscroll = function() {
  scrollFunction();
};

function scrollFunction() {
  const toTop = document.getElementById("toTop");
  if (!toTop) return;

  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    toTop.style.display = "block";
  } else {
    toTop.style.display = "none";
  }
}


// =====================
// Preloader
// =====================
$(document).ready(function($) {
  $(".preloader-wrapper").fadeOut();
  $("body").removeClass("preloader-site");
});

$(window).on("load", function() {
  $("body").addClass("preloader-site");
});


// =====================
// Safety: prevent JS from crashing silently
// =====================
window.onerror = function(message, source, lineno, colno, error) {
  console.warn("⚠️ JavaScript warning suppressed:", message);
  return true;
};

