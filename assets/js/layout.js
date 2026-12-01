/*
	Shared layout for the Strata pages.
	The script URL identifies the site root even when the site is in a subdirectory.
*/
(function() {
	var siteRoot = new URL('../../', document.currentScript.src),
		main = document.getElementById('main');

	function siteUrl(path) {
		return new URL(path, siteRoot).href;
	}

	function createHeader() {
		var header = document.createElement('header');
		header.id = 'header';
		header.innerHTML = `
			<div class="inner">
				<a class="image avatar site-logo" aria-label="Αρχική"><img alt="" width="1268" height="1241" /></a>
				<h1><strong>ΠΑΠΑΔΟΠΟΥΛΟΣ ΧΑΡ. ΝΙΚΟΛΑΟΣ</strong><br />
					ΔΑΣΟΛΟΓΟΣ ΕΔΕ<br />
					ΔΑΣΟΤΕΧΝΙΚΑ ΕΡΓΑ &amp; ΠΡΑΣΙΝΟΥ<br />
					ΛΟΙΠΕΣ ΚΑΤΑΣΚΕΥΑΣΤΙΚΕΣ ΕΡΓΑΣΙΕΣ
				</h1>
			</div>`;
		header.querySelector('a').href = siteUrl('index.html');
		header.querySelector('img').src = siteUrl('images/logo1-photorealistic-contractor.png');
		return header;
	}

	function createNavigation(current) {
		var nav = document.createElement('nav');
		nav.setAttribute('aria-label', 'Κύρια πλοήγηση');
		nav.innerHTML = `
			<ul class="actions">
				<li><a class="button">Εξοπλισμός</a></li>
				<li><a class="button">Αξιόλογα Έργα</a></li>
			</ul>`;

		var links = nav.querySelectorAll('a');
		links[0].href = siteUrl('eksoplismoi/index.html');
		links[1].href = siteUrl('erga/index.html');

		var active = current === 'eksoplismos' ? links[0] : current === 'erga' ? links[1] : null;
		if (active) {
			active.classList.add('primary');
			active.setAttribute('aria-current', 'page');
		}
		return nav;
	}

	function createFooter() {
		var footer = document.createElement('footer');
		footer.id = 'footer';
		footer.innerHTML = `
			<div class="inner">
				<ul class="icons">
					<li><a href="tel:+306972818744" class="icon solid fa-phone"><span class="label">Τηλέφωνο</span></a></li>
					<li><a href="mailto:nikos.prasino@gmail.com" class="icon solid fa-envelope"><span class="label">Email</span></a></li>
				</ul>
				<p class="site-credit" lang="en">Made by <a href="https://www.linkedin.com/in/charis-papadopoulos-gr/" target="_blank" rel="noopener">Charis Papadopoulos</a></p>
			</div>`;
		return footer;
	}

	function createFundingFooter() {
		var footer = document.createElement('footer');
		footer.className = 'funding-footer';
		footer.setAttribute('aria-label', 'Συγχρηματοδότηση');
		footer.innerHTML = `<img src="${siteUrl('images/eu-funding-footer.png')}" width="1684" height="212"
			alt="Με τη συγχρηματοδότηση της Ευρωπαϊκής Ένωσης. ΕΣΠΑ 2021–2027, Βιώσιμη Ανάπτυξη για Όλους. Πρόγραμμα Ανταγωνιστικότητα 2021–2027." />`;
		return footer;
	}

	main.before(createHeader());
	if (document.body.hasAttribute('data-navigation')) {
		main.prepend(createNavigation(document.body.getAttribute('data-navigation')));
	}
	main.after(createFooter(), createFundingFooter());
})();
