(function () {
	'use strict';

	const statement = new URL('../../prosvasimotita/index.html', document.currentScript.src);
	const heading = document.querySelector('#main section > :is(h1, h2)');
	heading.id ||= 'main-content';
	heading.tabIndex = -1;
	const skip = document.createElement('a');
	skip.className = 'access-skip';
	skip.href = '#' + heading.id;
	skip.textContent = 'Μετάβαση στο κύριο περιεχόμενο';
	document.body.prepend(skip);

	const footerLink = document.createElement('a');
	footerLink.href = statement;
	footerLink.className = 'access-statement';
	footerLink.textContent = 'Δήλωση προσβασιμότητας';
	document.querySelector('#footer .inner').append(footerLink);
	for (const link of document.querySelectorAll('#footer .icons a')) {
		link.setAttribute('aria-label', link.textContent.trim());
	}

	const menu = document.createElement('details');
	menu.className = 'access-menu';
	menu.innerHTML = `<summary>Προσβασιμότητα</summary>
		<div><label><input type="checkbox"> Υψηλή αντίθεση</label>
		<a>Δήλωση και επικοινωνία</a></div>`;
	menu.querySelector('a').href = statement;
	document.body.append(menu);
	const contrast = menu.querySelector('input');
	try {
		contrast.checked = localStorage.getItem('prasino-high-contrast') === 'true';
	} catch { /* Preferences still work for this page when storage is disabled. */ }
	document.documentElement.classList.toggle('access-contrast', contrast.checked);
	contrast.addEventListener('change', () => {
		document.documentElement.classList.toggle('access-contrast', contrast.checked);
		try { localStorage.setItem('prasino-high-contrast', String(contrast.checked)); } catch {}
	});
	menu.addEventListener('keydown', event => {
		if (event.key === 'Escape') {
			menu.open = false;
			menu.querySelector('summary').focus();
		}
	});
	document.addEventListener('click', event => {
		if (!menu.contains(event.target)) menu.open = false;
	});

	// Poptrox builds one overlay per gallery on window load. Keep its rendering,
	// captions and mouse handlers, and give each overlay a native modal boundary.
	window.addEventListener('load', () => {
		const overlays = document.querySelectorAll('.poptrox-overlay');
		document.querySelectorAll('.photo-gallery').forEach((gallery, index) => {
			const options = $(gallery).prop('_poptrox');
			if (!options || !overlays[index]) return;

			const overlay = overlays[index];
			const popup = overlay.querySelector('.poptrox-popup');
			const dialog = document.createElement('dialog');
			dialog.className = 'access-photo-dialog';
			dialog.setAttribute('aria-label', 'Προβολή φωτογραφίας');
			overlay.before(dialog);
			dialog.append(overlay);
			const links = gallery.querySelectorAll('.work-item a.image');
			let opener;
			for (const link of links) {
				link.setAttribute('aria-haspopup', 'dialog');
				link.addEventListener('click', () => { opener = link; }, true);
			}

			const labels = { closer: 'Κλείσιμο', 'nav-previous': 'Προηγούμενη φωτογραφία', 'nav-next': 'Επόμενη φωτογραφία' };
			for (const [selector, label] of Object.entries(labels)) {
				const control = popup.querySelector('.' + selector);
				control.tabIndex = 0;
				control.setAttribute('role', 'button');
				control.setAttribute('aria-label', label);
				control.addEventListener('keydown', event => {
					if (event.key === 'Enter' || event.key === ' ') {
						event.preventDefault();
						event.stopPropagation();
						control.click();
					}
				});
			}
			const caption = popup.querySelector('.caption');
			caption.setAttribute('role', 'status');
			$(popup).on('poptrox_switch', () => {
				const image = popup.querySelector('.pic img');
				if (image) {
					const source = Array.from(links).find(link => link.href === image.src);
					if (source) image.alt = source.querySelector('img').alt;
				}
			});
			$(caption).on('update', () => {
				requestAnimationFrame(() => {
					if (dialog.open && document.activeElement === dialog) popup.querySelector('.closer').focus();
				});
			});
			options.onPopupOpen = () => { dialog.showModal(); };
			options.onPopupClose = () => {
				dialog.close();
				opener?.focus();
			};
			// Finish the opening transition before dismissal, including when a
			// visitor presses Escape before the full-size image has loaded.
			function dismiss() {
				$(overlay).finish();
				$(popup).finish();
				$(popup).find('.pic img').off('load');
				options.usePopupForceClose = true;
				$(popup).trigger('poptrox_close');
				options.usePopupForceClose = false;
			}
			dialog.addEventListener('cancel', event => { event.preventDefault(); dismiss(); });
			dialog.addEventListener('keydown', event => {
				if (event.key === 'Escape') {
					event.preventDefault();
					event.stopPropagation();
					dismiss();
				}
				if (event.key === 'Tab') {
					const buttons = Array.from(popup.querySelectorAll('[role="button"]')).filter(el => el.getClientRects().length);
					const atEdge = event.shiftKey ? buttons[0] : buttons.at(-1);
					if (!buttons.length || document.activeElement === atEdge) {
						event.preventDefault();
						(event.shiftKey ? buttons.at(-1) : buttons[0])?.focus();
					}
				}
			});
		});
	});
})();
