// Modal functionality for project videos
document.addEventListener('DOMContentLoaded', function() {
  const modal = document.getElementById('modal');
  const modalVideo = document.getElementById('modalVideo');
  const closeBtn = document.getElementById('closeBtn');
  const galleryVideos = document.querySelectorAll('.project-gallery video');

  // Open modal on video click
  galleryVideos.forEach(video => {
    video.addEventListener('click', function() {
      let isLoaded = false;
      modalVideo.src = this.src;
      modal.style.display = 'flex';
      modalVideo.classList.add('loading'); // Show loading spinner
      modalVideo.style.opacity = '0'; // Hide video initially

      // Add listener immediately
      modalVideo.addEventListener('loadeddata', function() {
        isLoaded = true;
        console.log('Video loaded');
      }, { once: true });

      // Minimum spinner duration: fade in after 500ms if loaded, or when loaded
      const fadeInTimeout = setTimeout(() => {
        if (isLoaded) {
          performFadeIn();
        }
      }, 500);

      function performFadeIn() {
        clearTimeout(fadeInTimeout);
        modalVideo.classList.remove('loading');
        modalVideo.classList.add('fading-in');
        modalVideo.style.opacity = ''; // Let animation handle
        modalVideo.play(); // Auto-play in modal
        // Request fullscreen for the video
        if (modalVideo.requestFullscreen) {
          modalVideo.requestFullscreen();
        } else if (modalVideo.webkitRequestFullscreen) { // Safari
          modalVideo.webkitRequestFullscreen();
        } else if (modalVideo.msRequestFullscreen) { // IE11
          modalVideo.msRequestFullscreen();
        }
        console.log('Fading in video and requesting fullscreen');
      }

      // If loaded after timeout, fade in immediately
      const checkLoadInterval = setInterval(() => {
        if (isLoaded) {
          performFadeIn();
          clearInterval(checkLoadInterval);
        }
      }, 100);
    });
  });

  // Close modal with fade-out
  function closeModal() {
    modalVideo.classList.remove('fading-in');
    modalVideo.classList.add('fading-out');
    setTimeout(() => {
      modal.style.display = 'none';
      modalVideo.pause();
      modalVideo.currentTime = 0;
      modalVideo.classList.remove('loading', 'fading-out');
      modalVideo.style.opacity = ''; // Reset for next open
    }, 500); // Match transition duration
  }

  closeBtn.addEventListener('click', closeModal);

  // Close on outside click
  window.addEventListener('click', function(event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Smooth scrolling for all anchor links with href starting with #
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Navbar animation on scroll
  const header = document.querySelector('header');
  window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
      console.log('Scrolled class added');
    } else {
      header.classList.remove('scrolled');
      console.log('Scrolled class removed');
    }
  });
  console.log('Navbar scroll listener added');
});



