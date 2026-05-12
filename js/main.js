// main.js — jQuery interactions

$(document).ready(function () {

  // ===========================
  // LOADING SCREEN
  // ===========================
  setTimeout(function () {
    $('#loader').addClass('hidden');
    setTimeout(function () {
      $('#loader').hide();
    }, 600);
  }, 1800);


  // ===========================
  // HERO WELCOME ANIMATION
  // ===========================
  var heroItems = ['#hero-badge', '#hero-title', '#hero-fullname', '#hero-sub', '#hero-desc', '#hero-btns', '#hero-photo'];

  $('.hero-item').css({ opacity: 0, transform: 'translateY(20px)' });

  heroItems.forEach(function (id, index) {
    setTimeout(function () {
      $(id).animate({ opacity: 1 }, 500);
      $(id).css('transform', 'translateY(0)');
      $(id).css('transition', 'transform 0.5s ease');
    }, 1900 + index * 200);
  });


  // ===========================
  // SCROLL REVEAL
  // ===========================
  function revealSections() {
    $('.reveal').each(function () {
      var sectionTop = $(this).offset().top;
      var windowBottom = $(window).scrollTop() + $(window).height();
      if (windowBottom > sectionTop + 80) {
        $(this).addClass('visible');
      }
    });
  }

  $(window).on('scroll', revealSections);
  revealSections();


  // ===========================
  // SKILL BARS
  // ===========================
  var barsAnimated = false;

  function animateBars() {
    if (barsAnimated) return;
    var skillsTop = $('#skills').offset().top;
    var windowBottom = $(window).scrollTop() + $(window).height();
    if (windowBottom > skillsTop + 100) {
      barsAnimated = true;
      $('.skill-bar-fill').each(function () {
        var targetWidth = $(this).data('width') + '%';
        $(this).animate({ width: targetWidth }, 900);
      });
    }
  }

  $(window).on('scroll', animateBars);
  animateBars();


  // ===========================
  // NAVBAR — active link on scroll
  // ===========================
  $(window).on('scroll', function () {
    var scrollPos = $(document).scrollTop() + 100;
    $('section').each(function () {
      var sectionTop = $(this).offset().top;
      var sectionId = $(this).attr('id');
      if (scrollPos >= sectionTop) {
        $('.nav-links a').removeClass('active');
        $('.nav-links a[href="#' + sectionId + '"]').addClass('active');
      }
    });
  });


  // ===========================
  // SMOOTH SCROLL
  // ===========================
  $('.nav-links a, .hero-buttons a').on('click', function (e) {
    var target = $(this).attr('href');
    if (target && target.startsWith('#')) {
      e.preventDefault();
      $('html, body').animate({
        scrollTop: $(target).offset().top - 60
      }, 400);
      $('.nav-links').removeClass('open');
    }
  });


  // ===========================
  // HAMBURGER MENU
  // ===========================
  $('#hamburger').on('click', function () {
    $('.nav-links').toggleClass('open');
  });


  // ===========================
  // CIRCULAR SKILL RINGS
  // ===========================
  var circlesAnimated = false;

  function animateCircles() {
    if (circlesAnimated) return;
    var skillsTop = $('#skills').offset().top;
    var windowBottom = $(window).scrollTop() + $(window).height();
    if (windowBottom > skillsTop + 100) {
      circlesAnimated = true;
      $('.circle-skill').each(function () {
        var percent = $(this).data('percent');
        var circumference = 314;
        var offset = circumference - (percent / 100) * circumference;
        var $fill = $(this).find('.circle-fill');
        var $label = $(this).find('.circle-percent');
        $fill.css('stroke-dashoffset', offset);
        $({ val: 0 }).animate({ val: percent }, {
          duration: 1000,
          step: function () {
            $label.text(Math.round(this.val) + '%');
          },
          complete: function () {
            $label.text(percent + '%');
          }
        });
      });
    }
  }

  $(window).on('scroll', animateCircles);
  animateCircles();


  // ===========================
  // TIMELINE ACCORDION
  // ===========================
  $('.timeline-item').on('click', function () {
    $(this).find('.timeline-content p:not(.timeline-place)').slideToggle(200);
  });


  // ===========================
  // CONTACT FORM VALIDATION
  // ===========================
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    var valid = true;
    $('.error').text('');

    var name = $('#name').val().trim();
    if (name === '') {
      $('#name-error').text('Please enter your name.');
      valid = false;
    }

    var email = $('#email').val().trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
      $('#email-error').text('Please enter your email.');
      valid = false;
    } else if (!emailPattern.test(email)) {
      $('#email-error').text('Please enter a valid email.');
      valid = false;
    }

    var message = $('#message').val().trim();
    if (message === '') {
      $('#message-error').text('Please enter a message.');
      valid = false;
    }

    if (valid) {
      $('#success-msg').fadeIn(300);
      $('#contact-form')[0].reset();
      setTimeout(function () {
        $('#success-msg').fadeOut(300);
      }, 4000);
    }
  });

  $('input, textarea').on('focus', function () {
    $(this).css('border-color', '#8b5cf6');
  }).on('blur', function () {
    $(this).css('border-color', '#2a2a2a');
  });

});
