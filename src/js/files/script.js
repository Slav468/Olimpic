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
		$('.mobile-menu').addClass('open');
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

	$(
		'.header__tel, .header-main__tel, .header-white__tel, .mobile-menu__tel, .footer__contacts_th'
	).on('click', function () {
		$(this).parent().toggleClass('op');
	});
	$(' .footer__contacts_on').on('click', function () {
		$(this).parent().toggleClass('opn');
	});

	$('.menu__tt').on('click', function () {
		$(this).parent().parent().toggleClass('active');
	});
	$('.submenu__tt').on('click', function () {
		$(this).parent().parent().toggleClass('active');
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
	$('.dialogs').on(
		'click touch',
		'.close, .close-bg, .popup__close, #close',
		function () {
			$('.dialogs .popup').removeClass('active');
			$('.dialogs').animate({ opacity: 0 }, 200, function () {
				$('.dialogs').hide();
				$('.dialogs .popup').hide();
				$('.dialogs .thanks-popup').hide();
			});
			$('body').css({ 'overflow-y': 'auto' });
		}
	);
	$(document).keyup(function (e) {
		if (e.keyCode === 27) $('.dialogs .popup.active .close').click(); // esc
	});
});

Fancybox.bind('[data-fancybox]', {
	// Your custom options
});

// const menuButton = document.querySelector('.header-main__toggle');
// const menu = document.querySelector('.mobile-menu');
// const body = document.querySelector('body');
// const mobileClose = document.querySelector('.mobile-menu__close');
// let openMenu = false;
// menuButton.addEventListener('click', () => {
// 	menu.classList.add('mobile-menu__open');
// 	body.classList.add('lock');
// 	openMenu = !openMenu;
// });

// mobileClose.addEventListener('click', () => {
// 	menu.classList.remove('mobile-menu__open');
// 	body.classList.remove('lock');
// });

// const btnClubChoose = document.querySelector('.mobile-menu__menu-gym');
// btnClubChoose.addEventListener('click', () => {
// 	btnClubChoose.querySelector('#submenu').classList.toggle('open');
// });
