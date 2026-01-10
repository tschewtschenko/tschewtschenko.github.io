document.addEventListener('DOMContentLoaded', () => {
	const burger = document.querySelector('.desktop-burger');
	const menu = document.querySelector('.desktop-menu');
	const mobileIcon = document.querySelector('.mobile-menu-icon');

	const setOpen = (open) => {
		if (!menu) return;
		menu.classList.toggle('open', !!open);
		menu.setAttribute('aria-hidden', open ? 'false' : 'true');
		if (burger) burger.classList.toggle('active', !!open);
	};

	const closeMenu = () => setOpen(false);

	if (burger) {
		burger.addEventListener('click', (e) => {
			e.stopPropagation();
			setOpen(!menu || !menu.classList.contains('open'));
		});
	}

	if (mobileIcon) {
		mobileIcon.addEventListener('click', (e) => {
			e.stopPropagation();
			setOpen(!menu || !menu.classList.contains('open'));
		});
	}

	if (menu) {
		menu.querySelectorAll('a').forEach(link => {
			link.addEventListener('click', closeMenu);
		});
	}

	document.addEventListener('click', (e) => {
		if (menu && !menu.contains(e.target) && !(burger && burger.contains(e.target)) && !(mobileIcon && mobileIcon.contains(e.target))) {
			closeMenu();
		}
	});

	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') closeMenu();
	});

	const v = document.getElementById('localVideo');
	if (v) {
		v.muted = true;
		v.playsInline = true;
		const p = v.play && v.play();
		if (p && typeof p.then === 'function') {
			p.catch(() => {});
		}
	}
});
