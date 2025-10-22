$(document).ready(function(){
  
    // Expand gallery
    const slides = document.querySelectorAll('.slide');
    let active = document.querySelector('.slide.active');
  
    slides.forEach((slide) => {
    slide.onmouseover = () => {
        active.classList.remove('active');
        active = slide;
        slide.classList.add('active');
    }
    });



  // off canvas 1
  var caMenuWrap = $('.ca-mobile-menu-active > ul').clone();
  var caSideMenu = $('.ca-offcanvas-menu-1 nav');
  caSideMenu.append(caMenuWrap);
  if ($(caSideMenu).find('.sub-menu, .ca-mega-menu').length != 0) {
    $(caSideMenu).find('.sub-menu, .ca-mega-menu').parent().append('<button class="ca-menu-close"><i class="fas fa-chevron-right"></i></button>');
  }

  var sideMenuList = $('.ca-offcanvas-menu-1 nav > ul > li button.ca-menu-close, .tp-offcanvas-menu-1 nav > ul li.has-dropdown > a');
  $(sideMenuList).on('click', function (e) {
    console.log(e);
    e.preventDefault();F
    if (!($(this).parent().hasClass('active'))) {
      $(this).parent().addClass('active');
      $(this).siblings('.sub-menu, .ca-mega-menu').slideDown();
    } else {
      $(this).siblings('.sub-menu, .ca-mega-menu').slideUp();
      $(this).parent().removeClass('active');
    }
  });


  $(".ca-offcanvas-toogle").on('click', function(){
    $(".ca-offcanvas").addClass("ca-offcanvas-open");
    $(".ca-offcanvas-overlay").addClass("ca-offcanvas-overlay-open");
});

  $(".ca-offcanvas-close-toggle, .ca-offcanvas-overlay").on('click', function(){
    $(".ca-offcanvas").removeClass("ca-offcanvas-open");
    $(".ca-offcanvas-overlay").removeClass("ca-offcanvas-overlay-open");
});


// mobile menu 2
  var caMenuWrap2 = $('.ca-mobile-menu-active-2 > ul').clone();
  var caSideMenu2 = $('.ca-offcanvas-menu-2 nav');
  caSideMenu2.append(caMenuWrap2);
  if ($(caSideMenu2).find('.sub-menu, .ca-mega-menu').length != 0) {
    $(caSideMenu2).find('.sub-menu, .ca-mega-menu').parent().append('<button class="ca-menu-close2"><i class="fas fa-chevron-right"></i></button>');
  }

  var sideMenuList2 = $('.ca-offcanvas-menu-2 nav > ul > li button.ca-menu-close2, .tp-offcanvas-menu-1 nav > ul li.has-dropdown > a');
  $(sideMenuList2).on('click', function (e) {
    console.log(e);
    e.preventDefault();
    if (!($(this).parent().hasClass('active'))) {
      $(this).parent().addClass('active');
      $(this).siblings('.sub-menu, .ca-mega-menu').slideDown();
    } else {
      $(this).siblings('.sub-menu, .ca-mega-menu').slideUp();
      $(this).parent().removeClass('active');
    }
  });


  $(".ca-offcanvas-toogle").on('click', function(){
    $(".ca-offcanvas").addClass("ca-offcanvas-open");
    $(".ca-offcanvas-overlay").addClass("ca-offcanvas-overlay-open");
});

  $(".ca-offcanvas-close-toggle, .ca-offcanvas-overlay").on('click', function(){
    $(".ca-offcanvas").removeClass("ca-offcanvas-open");
    $(".ca-offcanvas-overlay").removeClass("ca-offcanvas-overlay-open");
});

// mobile menu 3
var caMenuWrap3 = $('.ca-mobile-menu-active-3 > ul').clone();
var caSideMenu3 = $('.ca-offcanvas-menu-3 nav');
caSideMenu3.append(caMenuWrap3);
if ($(caSideMenu3).find('.sub-menu, .ca-mega-menu').length != 0) {
  $(caSideMenu3).find('.sub-menu, .ca-mega-menu').parent().append('<button class="ca-menu-close3"><i class="fas fa-chevron-right"></i></button>');
}

var sideMenuList3 = $('.ca-offcanvas-menu-3 nav > ul > li button.ca-menu-close3, .tp-offcanvas-menu-1 nav > ul li.has-dropdown > a');
$(sideMenuList3).on('click', function (e) {
  console.log(e);
  e.preventDefault();
  if (!($(this).parent().hasClass('active'))) {
    $(this).parent().addClass('active');
    $(this).siblings('.sub-menu, .ca-mega-menu').slideDown();
  } else {
    $(this).siblings('.sub-menu, .ca-mega-menu').slideUp();
    $(this).parent().removeClass('active');
  }
});


$(".ca-offcanvas-toogle").on('click', function(){
  $(".ca-offcanvas").addClass("ca-offcanvas-open");
  $(".ca-offcanvas-overlay").addClass("ca-offcanvas-overlay-open");
});

$(".ca-offcanvas-close-toggle, .ca-offcanvas-overlay").on('click', function(){
  $(".ca-offcanvas").removeClass("ca-offcanvas-open");
  $(".ca-offcanvas-overlay").removeClass("ca-offcanvas-overlay-open");
});

// mobile menu 4
var caMenuWrap4 = $('.ca-mobile-menu-active-4 > ul').clone();
var caSideMenu4 = $('.ca-offcanvas-menu-4 nav');
caSideMenu4.append(caMenuWrap4);
if ($(caSideMenu4).find('.sub-menu, .ca-mega-menu').length != 0) {
  $(caSideMenu4).find('.sub-menu, .ca-mega-menu').parent().append('<button class="ca-menu-close4"><i class="fas fa-chevron-right"></i></button>');
}

var sideMenuList4 = $('.ca-offcanvas-menu-4 nav > ul > li button.ca-menu-close4, .tp-offcanvas-menu-1 nav > ul li.has-dropdown > a');
$(sideMenuList4).on('click', function (e) {
  console.log(e);
  e.preventDefault();
  if (!($(this).parent().hasClass('active'))) {
    $(this).parent().addClass('active');
    $(this).siblings('.sub-menu, .ca-mega-menu').slideDown();
  } else {
    $(this).siblings('.sub-menu, .ca-mega-menu').slideUp();
    $(this).parent().removeClass('active');
  }
});


$(".ca-offcanvas-toogle").on('click', function(){
  $(".ca-offcanvas").addClass("ca-offcanvas-open");
  $(".ca-offcanvas-overlay").addClass("ca-offcanvas-overlay-open");
});

$(".ca-offcanvas-close-toggle, .ca-offcanvas-overlay").on('click', function(){
  $(".ca-offcanvas").removeClass("ca-offcanvas-open");
  $(".ca-offcanvas-overlay").removeClass("ca-offcanvas-overlay-open");
});


    // stiky menu
    $(window).on('scroll',function(){
      var scroll = $ (window).scrollTop();
      if(scroll < 1){
        $(".stiky").removeClass("scroll-header");
      }else{
        $(".stiky").addClass("scroll-header");
      }
    });


  // scroll top 1
  $(window).on("scroll", function() {
    if ($(this).scrollTop() > 40) {
        $('#topBtn').fadeIn();
    } else {
        $('#topBtn').fadeOut();
    }
});

  $("#topBtn").on('click', function() {
    $('html, body').animate({ scrollTop: 0 }, 300);
});

// scroll top 2
$(window).on('scroll', function() {
  if ($(this).scrollTop() > 40) {
      $('#topBtn2').fadeIn();
  } else {
      $('#topBtn2').fadeOut();
  }
});


$("#topBtn2").on('click', function() {
  $('html, body').animate({scrollTop: 0}, 300);
});


// scroll top 3

$(window).on('scroll', function() {
  if ($(this).scrollTop() > 40) {
      $('#topBtn3').fadeIn();
  } else {
      $('#topBtn3').fadeOut();
  }
});


$("#topBtn3").on('click', function() {
  $('html, body').animate({scrollTop: 0}, 300);
});


  // scroll top 4

$(window).on('scroll', function() {
  if ($(this).scrollTop() > 40) {
      $('#topBtn4').fadeIn();
  } else {
      $('#topBtn4').fadeOut();
  }
});


$("#topBtn4").on('click', function() {
  $('html, body').animate({scrollTop: 0}, 300);
});







  // select
  $('select').niceSelect();

  // popup
  $('.popup-image').magnificPopup({
    type: 'image'
  });

  $('.popup-video').magnificPopup({
  type: 'iframe'
  });


  // counter UP
  $('.counter').counterUp({
      delay: 10,
      time: 1000
  });

  // Home 1 Slider 
$('.ca-hero1-active').slick({
  autoplay: true,
  draggable: true,
  arrows: false,
  dots: true,
  fade: true,
  speed: 3000,
  infinite: true,
  cssEase: 'ease',
  touchThreshold: 100,
  
});


// Home 1 testimonial
$('.slider-main').slick({
  slidesToShow: 1,
  arrows: false,
  asNavFor: '.sm-slider-nav',
  vertical: true,
  autoplay: true,
  verticalSwiping: true,
  dots:false
});

$('.sm-slider-nav').slick({
  slidesToShow: 3,
  asNavFor: '.slider-main',
  vertical: true,
  focusOnSelect: true,
  autoplay: true,
  arrows:false
});


// Home 2 slider 
$('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: '.slider-nav',
  autoplay:true,
  speed: 3000,
});

$('.slider-nav').slick({
  slidesToShow: 3,  
  slidesToScroll: 1,
  asNavFor: '.slider-for',
  dots: false,
  centerMode: true,
  focusOnSelect: true,
  vertical: true, 
  arrows: false, 
  verticalSwiping: true ,
  autoplay:true,
  speed: 3000,
});
    
// service2 slider
$('.ca-service-slier-2').slick({
  arrows: false,
  dots: true,
  centerMode: true,
  centerPadding: '0px',
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});


// testimonial 2 
$('.ca-testimonial-2').slick({
  arrows:true,
  dots: false,
  centerMode: true,
  centerPadding: '0px',
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  prevArrow:'<span class="priv_arrow"><i class="fa-regular fa-arrow-right"></i></span>',
  nextArrow:'<span class="next_arrow"><i class="fa-regular fa-arrow-left"></i></span>',
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});


// Slider 3 Active
$('.ca-slider-active-3').slick({ 
  arrows: false,
  dots: true,
  centerPadding: '0px',
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  prevArrow:'<span class="prev_arrow1"><i class="fa-regular fa-arrow-right"></i></span>',
  nextArrow:'<span class="next_arrow1"><i class="fa-regular fa-arrow-left"></i></span>',
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 1,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});

// testimonial 3 
$('.ca-testimonial-3').slick({
  arrows:false,
  dots: true,
  centerPadding: '0px',
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});


// testimonial 4
$('.ca-testimonials-4').slick({
  arrows:false,
  dots: true,
  slidesToShow: 2,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});

// Services 4
$('.ca-services-4').slick({
  arrows:false,
  dots: true,
  centerMode: true,
  centerPadding: '0px',
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
});

// Brand logo Slider
$('.ca-brand-slides').slick({
  autoplay: true,
  autoplaySpeed: 0,
  speed: 5000,
  arrows: false,
  swipe: false,
  slidesToShow: 6,
  cssEase: 'linear',
  pauseOnFocus: false,
  pauseOnHover: false,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 4,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      }
    }
  ]
});
$('.ca-brand-slides-2').slick({
  autoplay: true,
  autoplaySpeed: 0,
  speed: 5000,
  arrows: false,
  swipe: false,
  slidesToShow: 6,
  cssEase: 'linear',
  pauseOnFocus: false,
  pauseOnHover: false,
  rtl: true,
  responsive: [
    {
      breakpoint: 991,
      settings: {
        slidesToShow: 4,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      }
    }
  ]
});



  // aos
  AOS.init();
  AOS.init({disable: 'mobile'});



  	// preloader js
	function loader() {
		$(window).on('load', function () {
			$('#ctn-preloader').addClass('loaded');
			$("#loading").fadeOut(500);

			if ($('#ctn-preloader').hasClass('loaded')) {
				$('#preloader').delay(900).queue(function () {
					$(this).remove();
				});
			}
		});
	}
	loader();


  
});



//form validation
// document.addEventListener("DOMContentLoaded", function () {
//   const form = document.querySelector("form");
//   const successMessage = document.getElementById("successMessage");

  
//   if (!form) {
//     return;
//   }

//   form.addEventListener("submit", function (event) {
//       event.preventDefault();

//       const firstName = document.getElementById("firstName").value.trim();
//       const lastName = document.getElementById("lastName").value.trim();
//       const email = document.getElementById("email").value.trim();

//       const firstNameError = document.getElementById("firstNameError");
//       const lastNameError = document.getElementById("lastNameError");
//       const emailError = document.getElementById("emailError");

//       const nameRegex = /^[A-Za-z]+$/;
//       const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

//       let isValid = true;

//       // Validate First Name
//       if (firstName === "" || !nameRegex.test(firstName)) {
//           firstNameError.textContent = "Enter a valid first name (only letters).";
//           isValid = false;
//       } else {
//           firstNameError.textContent = "";
//       }

//       // Validate Last Name
//       if (lastName === "" || !nameRegex.test(lastName)) {
//           lastNameError.textContent = "Enter a valid last name (only letters).";
//           isValid = false;
//       } else {
//           lastNameError.textContent = "";
//       }

     
      // if (email === "" || !emailRegex.test(email)) {
      //     emailError.textContent = "Enter a valid email address.";
      //     isValid = false;
      // } else {
      //     emailError.textContent = "";
      // }

      // If all fields are valid, show success message and reset form
//       if (isValid) {
//         successMessage.style.display = "block";
//           form.reset(); // Reset the form fields

//           // Remove validation error messages after reset
//           setTimeout(() => {
//               firstNameError.textContent = "";
//               lastNameError.textContent = "";
//               emailError.textContent = "";
//           }, 100); // Small delay to ensure errors don't show after reset
//       }
//   });
// });





//enquire form validation:


const enquireForm = document.querySelector("#enquireForm");

  if (enquireForm) {
    enquireForm.addEventListener("submit", function (event) {
      event.preventDefault();
      let isValid = true;

      function setError(element, message) {
        const errorElement = document.getElementById(element.id + "Error");
        errorElement.textContent = message;
        errorElement.style.color = "red";
        isValid = false;
      }

      function clearError(element) {
        const errorElement = document.getElementById(element.id + "Error");
        errorElement.textContent = "";
      }

      const firstName = document.getElementById("enquireFirstName");
      const lastName = document.getElementById("enquireLastName");
      const company = document.getElementById("company");
      const phone = document.getElementById("phone");
      const email = document.getElementById("enquireEmail");
      const serviceType = document.getElementById("serviceType");
      const commodity = document.getElementById("commodity");
      const packages = document.getElementById("packages");
      const weight = document.getElementById("weight");
      const cargo = document.querySelector('input[name="cargo"]:checked');

      if (!firstName.value.trim()) setError(firstName, "First Name is required");
      else clearError(firstName);

      if (!lastName.value.trim()) setError(lastName, "Last Name is required");
      else clearError(lastName);

      if (!company.value.trim()) setError(company, "Company Name is required");
      else clearError(company);

      const phonePattern = /^[0-9]{10,15}$/;
      if (!phonePattern.test(phone.value.trim())) {
        setError(phone, "Enter a valid phone number (10-15 digits)");
      } else clearError(phone);

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!emailPattern.test(email.value.trim())) {
        setError(email, "Enter a valid email address");
      } else clearError(email);

      if (!serviceType.value) setError(serviceType, "Please select a service type");
      else clearError(serviceType);

      if (!commodity.value.trim()) setError(commodity, "Commodity is required");
      else clearError(commodity);

      if (!cargo) {
        document.getElementById("commodityError").textContent = "Please select a cargo type";
        isValid = false;
      } else {
        document.getElementById("commodityError").textContent = "";
      }

      if (!packages.value.trim() || parseInt(packages.value) <= 0) {
        setError(packages, "Enter a valid number of packages");
      } else clearError(packages);

      if (!weight.value.trim() || parseFloat(weight.value) <= 0) {
        setError(weight, "Enter a valid weight");
      } else clearError(weight);

      if (isValid) {
        successMessage.style.display = "block";
        enquireForm.submit();
        form.reset();
      }
    });
  }


//CBM Calculator

document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('cbmForm');
  const errorMessage = document.getElementById("errorMessage");

  // console.log('cbmForm:', form); // Debugging: check if form exists

  if (!form) {
      // console.error("Form with ID 'cbmForm' not found!");
      return;
  }

  form.addEventListener('submit', function(e) {

      e.preventDefault();

      const length = parseFloat(document.getElementById('length')?.value);
      const width = parseFloat(document.getElementById('width')?.value);
      const height = parseFloat(document.getElementById('height')?.value);
      const packages = parseInt(document.getElementById('packages')?.value);

      if (length > 0 && width > 0 && height > 0 && packages > 0) {
          const cbm = (length * width * height * packages) / 1000000;
          document.getElementById('result').textContent = `CBM: ${cbm.toFixed(3)}`;
      } else {
        errorMessage.style.display = "block";
        form.reset(); 
      }
  });
});








