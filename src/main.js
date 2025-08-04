
$(document).on('ready', function() {

  //   slider-------

 $(".slider").slick({
      dots: true,
      arrows: false,
      infinite: true,
      autoplay: true,
      autoplaySpeed: 2000,
      speed: 800,
      fade: true,
      cssEase: "ease-in-out",
    });

    // ---testimonial slider--

$('.testimonial-slider').slick({
      dots: false,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 1000,
      infinite: true,
      speed: 600,
      slidesToShow: 3,
     slidesToScroll: 1,
      adaptiveHeight: true,

      responsive: [
    {
      breakpoint: 1024, // tablet
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 640, // mobile
      settings: {
        slidesToShow: 1,
      }
    }
  ]
    });

// ---arrival slider js---

 $('.arrival-slider').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  infinite: false,
  prevArrow:
    '<button type="button" class="slick-prev" aria-label="Previous"><i class="fas fa-chevron-left"></i></button>',
  nextArrow:
    '<button type="button" class="slick-next" aria-label="Next"><i class="fas fa-chevron-right"></i></button>',
  responsive: [
    {
      breakpoint: 1024,
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 640,
      arrows: false,
      settings: { slidesToShow: 1 }
    }
  ]
});

   






// footer--
    document.getElementById("year").textContent = new Date().getFullYear();
// ---end--
// Initialize MixItUp
  var mixer = mixitup('#product-list', {
    selectors: {
      target: '.mix' // or .blog-item if you're using that
    },
    animation: {
      duration: 300
    }
  });




  // Active button highlight
  const filterButtons = document.querySelectorAll('.filter-btn');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      filterButtons.forEach(b => b.classList.remove('active', 'bg-red-500', 'text-white', 'border-red-500'));
      this.classList.add('active', 'bg-red-500', 'text-white', 'border-red-500');
    });
  });

//  back to top js -----------
  $(window).scroll(function() {
    if ($(this).scrollTop() > 100) {
      $('#back-to-top').fadeIn();
    } else {
      $('#back-to-top').fadeOut();
    }
  });
 
  $('#back-to-top').click(function() {
    $('html, body').animate({ scrollTop: 0 }, 2000);
    return false;
  });

  // Scroll-based navbar background change

  window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
      navbar.classList.add('bg-white', 'dark:bg-black', 'shadow-md');
    } else {
      navbar.classList.remove('bg-white', 'dark:bg-black', 'shadow-md');
    }
  });



      const menuToggleBtn = document.getElementById("menu-toggle");
      const menu = document.getElementById("menu");
      const menuOpenIcon = document.getElementById("menu-open-icon");
      const menuCloseIcon = document.getElementById("menu-close-icon");

      const darkToggle = document.getElementById("darkToggle");
      const darkIcon = document.getElementById("dark-icon");
      const lightIcon = document.getElementById("light-icon");
      const html = document.documentElement;

      // Initialize dark mode - start light mode
      darkIcon.style.display = "none";
      lightIcon.style.display = "inline";
      html.classList.remove("dark");

      // Menu toggle for mobile
      menuToggleBtn.addEventListener("click", () => {
        if (menu.classList.contains("closed")) {
          menu.classList.remove("closed");
          menuOpenIcon.classList.add("hidden");
          menuCloseIcon.classList.remove("hidden");
        } else {
          menu.classList.add("closed");
          menuOpenIcon.classList.remove("hidden");
          menuCloseIcon.classList.add("hidden");
        }
      });

      // Dark mode toggle
      darkToggle.addEventListener("click", () => {
        if (html.classList.contains("dark")) {
          html.classList.remove("dark");
          darkIcon.style.display = "none";
          lightIcon.style.display = "inline";
        } else {
          html.classList.add("dark");
          darkIcon.style.display = "inline";
          lightIcon.style.display = "none";
        }
      });

      // Initially hide menu on mobile
      if (window.innerWidth < 768) {
        menu.classList.add("closed");
        menuOpenIcon.classList.remove("hidden");
        menuCloseIcon.classList.add("hidden");
      }

      // Optional: handle window resize to reset menu visibility
      window.addEventListener("resize", () => {
        if (window.innerWidth >= 768) {
          menu.classList.remove("closed");
          menuOpenIcon.classList.add("hidden");
          menuCloseIcon.classList.add("hidden");
        } else {
          menu.classList.add("closed");
          menuOpenIcon.classList.remove("hidden");
          menuCloseIcon.classList.add("hidden");
        }
      });
// active--------
const links = document.querySelectorAll(".nav-link");
  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage || (linkPage === "index.html" && currentPage === "")) {
      link.classList.add("active");
    }
  });


// -----color variaction----
window.changeColor = function(color) {
  let url = "";
  if (color === "green") {
    url = "img/shirt.png";
  } else if (color === "white") {
    url = "img/shirt3.png";
  } else if (color === "blue") {
    url = "img/shirt2.png";
  }
  document.getElementById("productImage").src = url;
};

window.selectSize = function(btn) {
  const buttons = document.querySelectorAll("#sizes button");
  buttons.forEach((b) =>
    b.classList.remove("bg-black", "text-white", "border-black")
  );
  btn.classList.add("bg-black", "text-white", "border-black");
};

// active btn---

const colorBtns = document.querySelectorAll(".color-btn");

  colorBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      colorBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      // You can change the image if needed
    });
  });


// -----We Love js----

 window.changeImage = function (thumb, targetId) {
        const main = document.getElementById(targetId);
        if (main && thumb.src) {
          main.src = thumb.src;
        }

        const group = thumb.closest(".thumbnail-group");
        const allThumbs = group.querySelectorAll("img");
        allThumbs.forEach((img) =>
          img.classList.remove("ring-2", "ring-offset-2", "ring-red-500")
        );

        thumb.classList.add("ring-2", "ring-offset-2", "ring-red-500");
      };

// ----preloder js---
 window.addEventListener('load', function () {
    const preloader = document.getElementById('preloader');

    // Keep for 3 seconds then fade out
    setTimeout(() => {
      preloader.classList.add('opacity-0', 'pointer-events-none');

      // Remove after transition
      setTimeout(() => {
        preloader.remove();
      }, 1000); // 1s fade duration
    }, 3000); // Show for 3s
  });
});