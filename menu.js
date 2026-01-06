document.addEventListener('DOMContentLoaded', () => {
	const burger = document.querySelector('.desktop-burger');
	const menu = document.querySelector('.desktop-menu');
	const mobileIcon = document.querySelector('.mobile-menu-icon');
	if (!menu) return;

	const setOpen = (open) => {
		menu.classList.toggle('open', !!open);
		menu.setAttribute('aria-hidden', open ? 'false' : 'true');
		if (burger) burger.classList.toggle('active', !!open);
	};

	const closeMenu = () => setOpen(false);

	if (burger) {
		burger.addEventListener('click', (e) => {
			e.stopPropagation();
			setOpen(!menu.classList.contains('open'));
		});
	}

	if (mobileIcon) {
		mobileIcon.addEventListener('click', (e) => {
			e.stopPropagation();
			setOpen(!menu.classList.contains('open'));
		});
	}

	menu.querySelectorAll('a').forEach(link => {
		link.addEventListener('click', closeMenu);
	});

	document.addEventListener('click', (e) => {
		if (!menu.contains(e.target) && !(burger && burger.contains(e.target)) && !(mobileIcon && mobileIcon.contains(e.target))) {
			closeMenu();
		}
	});

	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') closeMenu();
	});
});
