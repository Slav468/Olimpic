// Подключение функционала
import { isMobile } from './functions.js';
// Подключение списка активных модулей
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import { flsModules } from './modules.js';

import '../jQuery371.js';

// import 'simplebar/dist/simplebar.css';

// You will need a ResizeObserver polyfill for browsers that don't support it! (iOS Safari, Edge, ...)
// import ResizeObserver from 'resize-observer-polyfill';
// window.ResizeObserver = ResizeObserver;

console.log(isMobile, flsModules);
document.addEventListener('DOMContentLoaded', () => {
	const EMAIL_PATTERN = new RegExp(/[a-z0-9._%+-]+@[a-z0-9.-]+.[a-z]{2,4}$/);
	const PHONE_PATTERN = new RegExp(
		/^\+375[\s|-]?[0-9]{2}[\s|-]?[0-9]{3}[\s|-]?[0-9]{2}[\s|-]?[0-9]{2}$/
	);

	const toggle = document.querySelector('.menu__toggle');
	const header = document.querySelector('.header');
	const body = document.querySelector('body');
	const closeMenu = document.querySelector('.js-close-menu');
	const backMenu = document.querySelector('.js-back-menu');
	const listDrop = document.querySelectorAll('.header__menu ul li.drop');
	const ifoDrop = document.querySelector('.header__info-drp');

	toggle.addEventListener('click', () => {
		header.classList.add('open');
		body.classList.add('overfl');
	});

	closeMenu.addEventListener('click', () => {
		header.classList.remove('open');
		header.classList.remove('drp');
		listDrop.forEach(drop => {
			drop.classList.remove('op');
		});
		body.classList.remove('overfl');
	});

	const listDropBtn = document.querySelectorAll('.header__menu ul li .ar');

	listDropBtn.forEach(el => {
		el.addEventListener('click', e => {
			const target = e.currentTarget;
			target.parentNode.classList.add('op');
			header.classList.add('drp');
		});
	});

	backMenu.addEventListener('click', e => {
		listDrop.forEach(drop => {
			drop.classList.remove('op');
		});
		header.classList.remove('drp');
		ifoDrop.classList.remove('opn');
	});

	const dropDown = document.querySelectorAll('.drop__wrap .ar');

	dropDown.forEach(item => {
		item.addEventListener('click', e => {
			const target = e.currentTarget;
			const dropUl = target.parentNode.nextElementSibling;

			if (dropUl.matches('.open')) {
				dropUl.classList.remove('open');
			} else {
				closeDrop();
				dropUl.classList.add('open');
			}
		});
	});

	function closeDrop() {
		const openDrop = document.querySelectorAll('.open');
		openDrop.forEach(item => {
			item.classList.remove('open');
		});
	}

	const popupUploadButtons = document.querySelectorAll('.upload__button');

	popupUploadButtons.forEach(button => {
		button.addEventListener('click', e => {
			e.preventDefault();

			const target = e.currentTarget;
			const inputTarget = target.parentElement.previousElementSibling;
			inputTarget.click();
			inputTarget.addEventListener('change', e => {
				let currentFileName = '';
				const spanText =
					e.currentTarget.nextElementSibling.querySelector('span');

				console.log(spanText);

				if (e.currentTarget.files.length > 0) {
					const fileName = e.currentTarget.files[0].name;
					currentFileName = fileName.split('.')[0];

					spanText.textContent = '';
					spanText.textContent = `${currentFileName}`;
				} else {
					spanText.textContent = '';
					currentFileName = 'Файл не выбран';
					spanText.textContent = `${currentFileName}`;
				}
			});
		});
	});

	// Enable button if form
	function toggleBtnForm() {
		const checkBoxes = document.querySelectorAll('[data-formCheckbox]');
		checkBoxes.forEach(item => {
			item.addEventListener('change', e => {
				const currTarget = e.currentTarget;
				const parentElement = currTarget.closest('[data-form]');
				const currBtn = parentElement.querySelector('[data-formBtn] button');
				const currCheck = item.querySelector('input');
				const isChecked = currCheck.checked;
				toggleBtnAttr(isChecked, currBtn);
			});
		});
	}
	function setBtnState() {
		const forms = document.querySelectorAll('[data-form]');
		forms.forEach(form => {
			const formCheckBox = form.querySelector('[data-formCheckbox] input');
			const formBtn = form.querySelector('[data-formBtn] button');
			const isChecked = formCheckBox.checked;
			toggleBtnAttr(isChecked, formBtn);
		});
	}
	function toggleBtnAttr(state, btn) {
		if (state) {
			btn.removeAttribute('disabled');
		} else {
			btn.setAttribute('disabled', '');
		}
	}

	if (document.querySelector('[data-formCheckbox]')) {
		setBtnState();
		toggleBtnForm();
	}

	if (document.querySelector('[data-form]')) {
		const forms = document.querySelectorAll('[data-form]');
		forms.forEach(form => {
			const btn = form.querySelector('[data-formBtn] button');
			btn.addEventListener('click', e => {
				e.preventDefault();
				console.log('click');
			});
		});
	}

	// async function sendFormData(data) {
	// 	console.log('In send');
	// 	const response = await fetch('../../formData.json', {
	// 		method: 'POST',
	// 		body: data,
	// 	});
	// 	const result = await response.json();
	// 	console.log(result);
	// }

	// function getFormDataVerticalForm(id) {
	// 	const form = document.getElementById(id);
	// 	const formsBtn = form.querySelector('[data-formBtn]');
	// 	const formData = new FormData(form);
	// 	const formTitle = form.querySelector('[data-formTitle]').textContent;
	// 	const formItems = form.querySelectorAll('[data-formData]');
	// 	formData.append('title', formTitle);
	// 	formItems.forEach(item => {
	// 		const label = item.querySelector('label').textContent;
	// 		const value = item.querySelector('input').value;
	// 		formData.append(label, value);
	// 	});

	// 	if (form.querySelector('[data-formSelect]')) {
	// 		const selects = document.querySelectorAll('[data-formSelect]');
	// 		selects.forEach(item => {
	// 			const label = item.querySelector('label').textContent;
	// 			const value = item.querySelector('select').value;
	// 			const valueOptions = item.querySelectorAll('option')[value].textContent;
	// 			formData.append(label, valueOptions);
	// 		});
	// 	}

	// 	formsBtn.addEventListener('click', e => {
	// 		e.preventDefault();
	// 		console.log('to Send');
	// 		sendFormData(formData);
	// 	});
	// }

	// if (document.querySelector('#form-general')) {
	// 	getFormDataVerticalForm('form-general');
	// }

	// Accordion toggle
	function eventAccord() {
		const accordingAll = document.querySelectorAll('.accordion');
		accordingAll.forEach(accordion => {
			const accordionItems = accordion.children;
			for (let item of accordionItems) {
				item.addEventListener('click', e => {
					const targetChild = e.currentTarget;
					targetChild.classList.toggle('accordion-active');
				});
			}
		});
	}

	if (document.querySelector('.accordion')) {
		eventAccord();
	}

	// Form validate
	function inputValidate(selector, pattern) {
		const emailInputs = document.querySelectorAll(selector);

		emailInputs.forEach(input => {
			input.addEventListener('change', e => {
				const currentInput = e.currentTarget;
				const value = currentInput.value;
				const isValidate = validateAny(value, pattern);

				if (isValidate) {
					currentInput.parentElement.setAttribute('valid', '');
					currentInput.parentElement.removeAttribute('inValid', '');
				} else {
					currentInput.parentElement.setAttribute('inValid', '');
					currentInput.parentElement.removeAttribute('valid', '');
				}
			});
		});
	}

	function validateAny(value, pattern) {
		const isValidate = pattern.test(value);
		return isValidate;
	}

	if (document.querySelector('[data-formData]')) {
		inputValidate('[data-formData] input[type="email"]', EMAIL_PATTERN);
		inputValidate('[data-formData] input[type="tel"]', PHONE_PATTERN);
	}
});

$(document).ready(function () {
	$('.header__info-tit, .header-concept__info-tit').on('click', function () {
		$(this).parent().toggleClass('opn');
	});

	$('.footer__contacts-tel .tel-ico').on('click', function () {
		$(this).parent().parent().toggleClass('op');
	});
	$('.tel-ico').on('click', function () {
		$(this).parent().toggleClass('op');
	});
	$(' .footer__contacts_on').on('click', function () {
		$(this).toggleClass('opn');
	});

	$('.menu__tt, .submenu__tt').on('click', function () {
		$(this).parent().parent().toggleClass('active');
	});

	$('.header__info-item_cont').on('click', function () {
		$('.header__info-drp').addClass('opn');
		$('.header').addClass('drp');
	});

	// $('.accordion__item').on('click', function (e) {
	// 	e.preventDefault();
	// 	var $this = $(this);

	// 	if (!$this.hasClass('accordion-active')) {
	// 		$('.accordion__content').slideUp(400);
	// 		$('.accordion__item').removeClass('accordion-active');
	// 		$('.accordion__arrow').removeClass('accordion__rotate');
	// 	}

	// 	$this.toggleClass('accordion-active');
	// 	$this.next().slideToggle();
	// 	$('.accordion__arrow', this).toggleClass('accordion__rotate');
	// });

	$('ul.tabs li').click(function () {
		var $this = $(this);
		var $theTab = $(this).attr('id');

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
	$('.dialogs').on('click touch', '.close, #close, .close-bg', function () {
		$('.dialogs .popup').removeClass('active');
		$('.dialogs').animate({ opacity: 0 }, 200, function () {
			$('.dialogs').hide();
			$('.dialogs .popup').hide();
			$('.dialogs .thanks-popup').hide();
		});
		$('body').css({ 'overflow-y': 'auto' });
	});
	$(document).keyup(function (e) {
		if (e.keyCode === 27) $('.dialogs, .popup.active, .close, #close').click(); // esc
	});
});

Fancybox.bind('[data-fancybox]', {
	// Your custom options
});
