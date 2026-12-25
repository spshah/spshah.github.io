
function UpdateLogoCoordinate() {
    // Get the logo container and the hex container
	const LogoEle = document.querySelector('.logo-container');
	const PolyEle = document.querySelector('.hex-container');
	const LogoY = LogoEle.getBoundingClientRect().y;
	const LogoH = LogoEle.getBoundingClientRect().height;
	const PolyY = PolyEle.getBoundingClientRect().y;
	const PolyH = PolyEle.getBoundingClientRect().height;
	const PolyM = PolyY + (PolyH / 2);
	const LogoM = LogoY + (LogoH / 2);
	if(PolyM >= LogoM) {
		LogoEle.style.top = PolyM - LogoM + "px";
	}else {
		LogoEle.style.top = LogoM - PolyM + "px";
	}
};
  
// Wire up one ARIA tablist: click, arrow keys, Home and End.
function SetupTabs(tablist) {
	const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
	const indicator = tablist.querySelector('.JobSidebarindicator');

	function moveIndicator() {
		const tab = tabs.find(t => t.getAttribute('aria-selected') === 'true');
		if (!indicator || !tab.offsetWidth) return;
		const row = window.matchMedia('(max-width: 767px)').matches;
		indicator.style.top = (row ? tab.offsetTop + tab.offsetHeight - 2 : tab.offsetTop) + 'px';
		indicator.style.left = (row ? tab.offsetLeft : 0) + 'px';
		indicator.style.width = row ? tab.offsetWidth + 'px' : '2px';
		indicator.style.height = row ? '2px' : tab.offsetHeight + 'px';
	}

	function select(tab) {
		tabs.forEach(t => {
			const selected = t === tab;
			t.setAttribute('aria-selected', selected);
			t.tabIndex = selected ? 0 : -1;
			t.classList.toggle('sel_btn', selected);
			t.classList.toggle('desel_btn', !selected);
			document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
		});
		// Other tablists may have just become visible, so all indicators need placing.
		window.dispatchEvent(new Event('resize'));
	}

	tabs.forEach((tab, index) => {
		tab.addEventListener('click', () => select(tab));
		tab.addEventListener('keydown', e => {
			let next;
			if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (index + 1) % tabs.length;
			else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
			else if (e.key === 'Home') next = 0;
			else if (e.key === 'End') next = tabs.length - 1;
			else return;
			e.preventDefault();
			select(tabs[next]);
			tabs[next].focus();
		});
	});

	window.addEventListener('resize', moveIndicator);
	select(tabs[0]);
}

function SetupMenu() {
	const button = document.querySelector('.nav-ham button');
	const menu = document.getElementById('mobile-menu');

	function setOpen(open) {
		button.classList.toggle('nav-ham-cross', open);
		button.classList.toggle('nav-ham-button', !open);
		button.setAttribute('aria-expanded', open);
		menu.classList.toggle('nav-ham-menu', open);
		menu.classList.toggle('nav-ham-menu-closed', !open);
	}

	button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
	menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
			setOpen(false);
			button.focus();
		}
	});
}

function SetupVideos() {
	document.querySelectorAll('.video-button').forEach(button => {
		const dialog = document.getElementById(button.dataset.video);
		button.addEventListener('click', () => dialog.showModal());
		dialog.addEventListener('close', () => dialog.querySelector('video').pause());
	});
}

function nav_animation(){
	const nav_items = document.querySelectorAll('.nav-items .flex-nav-item');
		nav_items.forEach((nav_item) => {
		nav_item.classList.remove('nav-item-animation');
		});
	const navobserver = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				nav_items.forEach((nav_item) => {
					nav_item.classList.add('nav-item-animation');
				});
				return;
			}
		});
	});

navobserver.observe(document.querySelector(".nav-items .flex-nav-item"));
};
const Vicons = document.querySelector(".Vcontact_icons");
const Hicons = document.querySelector(".Hcontact_icons");

document.addEventListener("scroll", function () {
	const rect = Hicons.getBoundingClientRect();
	if(
		rect.top >= 0 &&
		rect.left >= 0 &&
		rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
		rect.right <= (window.innerWidth || document.documentElement.clientWidth) ) {
			Vicons.classList.add("Vicons_animation");
		} else {
			Vicons.classList.remove("Vicons_animation");
		}
});

document.addEventListener("DOMContentLoaded", function () {
	document.querySelectorAll('[role="tablist"]').forEach(SetupTabs);
	SetupMenu();
	SetupVideos();
	UpdateLogoCoordinate();
	nav_animation();
});
