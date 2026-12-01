/*
	Strata by HTML5 UP
	html5up.net | @ajlkn
	Free for personal and commercial use under the CCA 3.0 license (html5up.net/license)
*/

(function($) {

	var $window = $(window),
		$body = $('body'),
		$header = $('#header'),
		$footer = $('#footer'),
		$main = $('#main'),
		settings = {

			// Parallax background effect?
				parallax: true,

			// Parallax factor (lower = more intense, higher = less intense).
				parallaxFactor: 20

		};

	// Breakpoints.
		breakpoints({
			xlarge:  [ '1281px',  '1800px' ],
			large:   [ '981px',   '1280px' ],
			medium:  [ '737px',   '980px'  ],
			small:   [ '481px',   '736px'  ],
			xsmall:  [ null,      '480px'  ],
		});

	// Play initial animations on page load.
		$window.on('load', function() {
			window.setTimeout(function() {
				$body.removeClass('is-preload');
			}, 100);
		});

	// Touch?
		if (browser.mobile) {

			// Turn on touch mode.
				$body.addClass('is-touch');

			// Height fix (mostly for iOS).
				window.setTimeout(function() {
					$window.scrollTop($window.scrollTop() + 1);
				}, 0);

		}

	// Footer.
		breakpoints.on('<=medium', function() {
			$footer.insertAfter($main);
		});

		breakpoints.on('>medium', function() {
			$footer.appendTo($header);
		});

	// Header.

		// Parallax background.

			// Disable parallax on IE (smooth scrolling is jerky), and on mobile platforms (= better performance).
				if (browser.name == 'ie'
				||	browser.mobile)
					settings.parallax = false;

			if (settings.parallax) {

				breakpoints.on('<=medium', function() {

					$window.off('scroll.strata_parallax');
					$header.css('background-position', '');

				});

				breakpoints.on('>medium', function() {

					$window.on('scroll.strata_parallax', function() {
						var offset = -Math.max(0, $window.scrollTop()) / settings.parallaxFactor;
						// 100% aligns the photo's bottom edge with the header's bottom edge.
						$header.css('background-position', 'left top, left max(' + offset + 'px, 100%)');
					});
					$window.triggerHandler('scroll');

				});

				$window.on('load', function() {
					$window.triggerHandler('scroll');
				});

			}

	// Slideshows.
		$('[data-slideshow]').each(function() {
			var slideshow = this,
				slides = slideshow.querySelectorAll('[data-slide]'),
				controls = slideshow.querySelector('.slideshow-controls'),
				dots = slideshow.querySelector('[data-slide-dots]'),
				status = slideshow.querySelector('[data-slide-status]'),
				current = 0;

			function showSlide(index) {
				current = (index + slides.length) % slides.length;
				slides.forEach(function(slide, slideIndex) {
					slide.hidden = slideIndex !== current;
					dots.children[slideIndex].setAttribute('aria-current', slideIndex === current ? 'true' : 'false');
				});
				status.textContent = (current + 1) + ' / ' + slides.length;
			}

			if (slides.length > 1) {
				slides.forEach(function(slide, index) {
					var dot = document.createElement('button');
					dot.type = 'button';
					dot.setAttribute('aria-label', 'Φωτογραφία ' + (index + 1));
					dot.addEventListener('click', function() { showSlide(index); });
					dots.appendChild(dot);
				});
				slideshow.querySelector('[data-previous]').addEventListener('click', function() {
					showSlide(current - 1);
				});
				slideshow.querySelector('[data-next]').addEventListener('click', function() {
					showSlide(current + 1);
				});
				showSlide(0);
				controls.hidden = false;
				dots.hidden = false;
			}
		});

	// Photo galleries.
		function photoCaption($link) {
			return $link.next('h3, p').text() || $link.find('img').attr('alt') || '';
		}

		$('[data-show-captions] .work-item a.image').each(function() {
			var $link = $(this),
				caption = photoCaption($link);

			if (caption && !$link.next('h3, p').length) {
				$('<h3>').text(caption).insertAfter($link);
			}
		});

			$window.on('load', function() {

				var selector = '.work-item a.image',
					$galleries = $('.photo-gallery'),
					$links = $galleries.find(selector),
					hrefs = $links.map(function() { return this.getAttribute('href'); }).get();

				$galleries.poptrox({
					caption: photoCaption,
					overlayColor: '#2c2c2c',
					overlayOpacity: 0.85,
					popupCloserText: '',
					popupLoaderText: '',
					selector: selector,
					usePopupCaption: true,
					usePopupDefaultStyling: false,
					usePopupEasyClose: false,
					usePopupNav: true,
					windowMargin: (breakpoints.active('<=small') ? 0 : 50)
				});

				// Poptrox removes href and the focus outline while binding click handlers.
				$links.attr('href', function(index) { return hrefs[index]; }).css('outline', '');

			});

})(jQuery);
