// Подключение функционала
import { isMobile } from './functions.js';
// Подключение списка активных модулей
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { flsModules } from './modules.js';

import '../jQuery371.js';

console.log(isMobile, flsModules);

$(document).ready(function () {
	$('.header__toggle').on('click', function () {
		$('.header').addClass('open');
		$('body').addClass('overfl');
	});
	$('.js-close-menu').on('click', function () {
		$('.header').removeClass('open');
		$('body').removeClass('overfl');
	});

	$('.header__menu ul li .ar').on('click', function () {
		$(this).parent().addClass('op');
		$('.header').addClass('drp');
	});
	$('.js-back-menu').on('click', function () {
		$('.header__menu ul li.drop').removeClass('op');
		$('.header').removeClass('drp');
		$('.header__info-drp').removeClass('opn');
	});

	$('.header__info-tit').on('click', function () {
		$(this).parent().toggleClass('opn');
	});

	$('.header__tel, .footer__contacts_th').on('click', function () {
		$(this).parent().toggleClass('op');
	});
	$(' .footer__contacts_on').on('click', function () {
		$(this).parent().toggleClass('opn');
	});

	$('.menu__tt').on('click', function () {
		$(this).parent().toggleClass('active');
	});

	$('.header__info-item_cont').on('click', function () {
		$('.header__info-drp').addClass('opn');
		$('.header').addClass('drp');
	});

	$('.accordion__title').on('click', function (e) {
		e.preventDefault();
		var $this = $(this);

		if (!$this.hasClass('accordion-active')) {
			$('.accordion__content').slideUp(400);
			$('.accordion__title').removeClass('accordion-active');
			$('.accordion__arrow').removeClass('accordion__rotate');
		}

		$this.toggleClass('accordion-active');
		$this.next().slideToggle();
		$('.accordion__arrow', this).toggleClass('accordion__rotate');
	});

	$('ul.tabs li').click(function () {
		var $this = $(this);
		var $theTab = $(this).attr('id');
		console.log($theTab);
		if ($this.hasClass('active')) {
			// do nothing
		} else {
			$this
				.closest('.tabs_wrapper')
				.find('ul.tabs li, .tabs_container .tab_content')
				.removeClass('active');
			$(
				'.tabs_container .tab_content[data-tab="' +
					$theTab +
					'"], ul.tabs li[id="' +
					$theTab +
					'"]'
			).addClass('active');
		}
	});

	// opening popups
	$('body').on(
		'click touch',
		'.open-dialog, .open-popup, .open-form, .open-modal, .open-dialog a, .open-popup a, .open-form a, .open-modal a',
		function () {
			var category = $(this).attr('href');
			var categoryForm = $('.dialogs ' + category);
			$('.dialogs .popup').removeClass('active').hide();
			categoryForm.show();
			$('.dialogs').show();
			$('.dialogs').animate({ opacity: 1 }, 200, function () {
				categoryForm.addClass('active');
			});
			$('body').css({ 'overflow-y': 'hidden' });
			return false;
		}
	);

	// closing popups
	$('.dialogs').on('click touch', '.close, .close-bg', function () {
		$('.dialogs .popup').removeClass('active');
		$('.dialogs').animate({ opacity: 0 }, 200, function () {
			$('.dialogs').hide();
			$('.dialogs .popup').hide();
			$('.dialogs .thanks-popup').hide();
		});
		$('body').css({ 'overflow-y': 'auto' });
	});
	$(document).keyup(function (e) {
		if (e.keyCode === 27) $('.dialogs .popup.active .close').click(); // esc
	});
});

Fancybox.bind('[data-fancybox]', {
	// Your custom options
});

// const menu = document.querySelector('.mobile-menu');
// const body = document.querySelector('body');
// let openMenu = false;

// function openMobileMenu(toggle) {
// 	const menuButton = document.querySelector(toggle);

// 	menuButton.addEventListener('click', () => {
// 		menu.classList.add('mobile-menu__open');
// 		body.classList.add('lock');
// 		openMenu = !openMenu;
// 	});
// }

// openMobileMenu('.menu-toggle');

// function closeMobileMenu(selector) {
// 	const mobileClose = document.querySelector(selector);
// 	mobileClose.addEventListener('click', () => {
// 		menu.classList.remove('mobile-menu__open');
// 		body.classList.remove('lock');
// 	});

// 	const mobileArrowTo = document.querySelectorAll('.mobile-menu__list-img');

// 	mobileArrowTo.forEach(item => {
// 		item.addEventListener('click', e => {
// 			const currentElementId = e.currentTarget.id;
// 			const currentElement = document.querySelector(`.${currentElementId}`);
// 			const generalMenu = document.querySelector('.general-menu');
// 			currentElement.style.display = 'flex';
// 			currentElement.style.opacity = '1';
// 			generalMenu.style.opacity = `0`;

// 			const arrow = currentElement.querySelector('#arrow');
// 			arrow.addEventListener('click', () => {
// 				currentElement.style.opacity = `1`;
// 				currentElement.style.display = 'none';
// 				generalMenu.style.opacity = `1`;
// 			});

// 			const close = currentElement.querySelector('#close');
// 			close.addEventListener('click', () => {
// 				currentElement.style.opacity = `0`;
// 				currentElement.style.display = 'none';
// 				generalMenu.style.opacity = `1`;
// 				menu.classList.remove('mobile-menu__open');
// 				body.classList.remove('lock');
// 				openMenu = !openMenu;
// 			});
// 		});
// 	});
// }

// closeMobileMenu('.mobile-menu__close');

// const btnClubChoose = document.querySelector('.mobile-menu__menu-gym');
// btnClubChoose.addEventListener('click', () => {
// 	btnClubChoose.querySelector('#submenu').classList.toggle('open');
// });

// function openDropInclude(selector) {
// 	const element = document.querySelector(selector);
// 	element.addEventListener('click', e => {
// 		const target = e.currentTarget;
// 		const childs = target.children;
// 		for (let child of childs) {
// 			if (child.className.includes('drop')) {
// 				child.classList.toggle('open');
// 			}
// 		}
// 	});
// }

// openDropInclude('.mobile-menu__contacts');
// openDropInclude('.footer__contacts_on');

// function openDropOnLevel(selector) {
// 	const nodeItem = document.querySelector(selector);
// 	nodeItem.addEventListener('click', e => {
// 		const target = e.currentTarget;
// 		const children = target.parentNode.children;

// 		for (let child of children) {
// 			if (child.className.includes('drop')) {
// 				child.classList.toggle('open');
// 			}
// 		}
// 	});
// }

// openDropOnLevel('.mobile-menu__footer-tel');
// openDropOnLevel('.footer__contacts-tel');

// console.log(openMenu);
