// Подключение функционала
import { isMobile } from './functions.js';
// Подключение списка активных модулей
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

import { flsModules } from './modules.js';

import '../jQuery371.js';
import '../jQueryUI.js';
import '../jQueryUITouch.js';
import '../wNumb.js';

import * as noUiSlider from 'nouislider';
import 'nouislider/dist/nouislider.css';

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
	const listDrop = document.querySelectorAll('.header__menu ul .drop');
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

	const listDropBtn = document.querySelectorAll('.header__menu ul .drop .ar');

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

	const catalogMobileDrop = document.getElementById('catalog-drop');
	catalogMobileDrop.addEventListener('click', e => {
		const target = e.currentTarget;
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

	// if (document.querySelector('[data-form]')) {
	// 	const forms = document.querySelectorAll('[data-form]');
	// 	forms.forEach(form => {
	// 		const btn = form.querySelector('[data-formBtn] button');
	// 		btn.addEventListener('click', e => {
	// 			e.preventDefault();
	// 			const targetForm = e.currentTarget.closest('[data-form]');

	// 			getDataFromFrom(targetForm);
	// 		});
	// 	});
	// }

	// function getDataFromFrom(node) {
	// 	const formData = new FormData(node);
	// 	const simpleData = node.querySelectorAll('[data-formData]');
	// 	simpleData.forEach(data => {
	// 		const labelText = data.querySelector('label').textContent;
	// 		const inputValue = data.querySelector('input').value;
	// 		formData.append(labelText, inputValue);
	// 	});

	// 	if (node.querySelector('[data-formSelect]')) {
	// 		const selects = node.querySelectorAll('[data-formSelect]');
	// 		selects.forEach(item => {
	// 			const labelText = item.querySelector('label').textContent;
	// 			const selectValue = item.querySelector('select').value;
	// 			const selectOptions = item.querySelectorAll('select option');

	// 			formData.append(
	// 				labelText,
	// 				selectOptions[selectValue].textContent.trim()
	// 			);
	// 		});
	// 	}

	// 	if (node.querySelector('[data-textarea]')) {
	// 		const textAreas = node.querySelectorAll('[data-textarea]');
	// 		textAreas.forEach(item => {
	// 			const labelText = item.querySelector('label').textContent;
	// 			const textareaValue = item.querySelector('textarea').value;
	// 			formData.append(labelText, textareaValue);
	// 		});
	// 	}

	// 	async function postFormData(data) {
	// 		const response = await fetch('/ajax/form.php', {
	// 			method: 'POST',
	// 			body: data,
	// 		});

	// 		const result = await response.json();
	// 	}

	// 	postFormData(formData);

	// 	return formData;
	// }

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

	// Accordion toggle
	function eventAccord() {
		const accordingAll = document.querySelectorAll('.accordion');
		accordingAll.forEach(accordion => {
			const accordionItems = accordion.children;
			for (let item of accordionItems) {
				item.addEventListener('click', e => {
					const targetChild = e.currentTarget;

					if (targetChild.matches('.accordion-active')) {
						targetChild.classList.toggle('accordion-active');
					} else {
						for (let item of accordionItems) {
							item.classList.remove('accordion-active');
						}
						targetChild.classList.toggle('accordion-active');
					}
				});
			}
		});
	}

	if (document.querySelector('.accordion')) {
		eventAccord();
	}

	// Filter open
	function openFilter() {
		const filter = document.querySelector('.filter');

		const filterButton = filter.querySelector('.filter-drop');
		const filterHidden = filter.querySelector('.filter-hidden');

		filterButton.addEventListener('click', e => {
			filter.classList.toggle('open');
		});
	}
	if (document.querySelector('.filter')) {
		openFilter();
	}

	// Filter sort open
	if (document.querySelector('.filter-sort')) {
		const filterSort = document.querySelector('.filter-sort');

		const trigger = filterSort.querySelector('.trigger');
		trigger.addEventListener('click', e => {
			filterSort.classList.toggle('active');
		});
	}

	// Filtered button active
	if (document.querySelector('.filter-sort__drop')) {
		const filterWrapper = document.querySelector('.filter-sort__drop');
		filterWrapper.addEventListener('click', e => {
			const target = e.target;
			if (target.matches('.filter-sort__button')) {
				const buttons = filterWrapper.children;
				for (let item of buttons) {
					item.classList.remove('filtered');
				}
				target.classList.add('filtered');
			}
		});
	}

	// Tabs
	function eventTabs() {
		const tabs = document.querySelector('.tab');
		const tabsList = tabs.querySelector('.tab-list');
		const tabContent = tabs.querySelector('.tab-content');

		tabsList.addEventListener('click', e => {
			const target = e.target;
			if (target.matches('.tab-list__item')) {
				const attribute = target.getAttribute('data-tab');
				removeActive(tabsList);
				removeActive(tabContent);
				setActiveTab(target);
				setActiveTabContent(tabContent, attribute);
			} else {
				return;
			}
		});
	}

	function removeActive(parent) {
		const children = parent.children;
		for (let item of children) {
			item.classList.remove('active');
		}
	}

	function setActiveTab(element) {
		element.classList.add('active');
	}

	function setActiveTabContent(parent, attribute) {
		const tabContentItem = parent.querySelector(`[data-tab="${attribute}"]`);
		tabContentItem.classList.add('active');
	}

	if (document.querySelector('.tab')) {
		eventTabs();
	}

	// Drop for catalog mobile menu
	if (document.getElementById('catalog-drop')) {
		const allSvg = document.querySelectorAll('.drop-list__svg');

		allSvg.forEach(svg => {
			svg.addEventListener('click', e => {
				const target = e.currentTarget;
				const drop = target.closest('.drop-list__item');
				drop.classList.toggle('active');
			});
		});
	}

	// Counter in card
	if (document.querySelector('.count')) {
		const countsBlocks = document.querySelectorAll('.count');
		countsBlocks.forEach(block => {
			block.addEventListener('click', e => {
				const target = e.target;

				if (target.closest('.count__minus')) {
					const counter = target
						.closest('.count')
						.querySelector('.count__counter');
					let num =
						+counter.textContent > 1
							? +counter.textContent--
							: +counter.textContent;
				}
				if (target.closest('.count__plus')) {
					let num = +target.closest('.count').querySelector('.count__counter')
						.textContent++;
				}
			});
		});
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
			$('body').addClass('overfl');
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

		if ($('header').hasClass('open')) {
			console.log('if');
		} else {
			console.log('else');
			$('body').removeClass('overfl');
		}
	});

	$(document).keyup(function (e) {
		if (e.keyCode === 27) $('.dialogs, .popup.active, .close, #close').click(); // esc
	});
});

if (document.getElementById('slider')) {
	const slider = document.getElementById('slider');
	const inputRangeMin = document.getElementById('minCost');
	const rangeMinValue = +inputRangeMin.getAttribute('min');
	const inputRangeMax = document.getElementById('maxCost');
	const rangeMaxValue = +inputRangeMax.getAttribute('max');
	const pageMaxValue = +inputRangeMax.getAttribute('data-max-value');
	const inputs = [inputRangeMin, inputRangeMax];

	noUiSlider.create(slider, {
		start: [rangeMinValue, rangeMaxValue],
		behaviour: 'tap',
		connect: true,
		range: {
			min: 0,
			max: pageMaxValue,
		},
		tooltips: [true, wNumb({ decimals: 0 })],
		format: wNumb({
			decimals: 0,
		}),
	});

	slider.noUiSlider.on('update', function (values, handle) {
		inputs[handle].value = values[handle];
	});

	inputs.forEach(function (input, handle) {
		input.addEventListener('change', function () {
			slider.noUiSlider.setHandle(handle, this.value);
		});

		input.addEventListener('keydown', function (e) {
			let values = slider.noUiSlider.get();
			let value = Number(values[handle]);

			// [[handle0_down, handle0_up], [handle1_down, handle1_up]]
			let steps = slider.noUiSlider.steps();

			// [down, up]
			let step = steps[handle];

			let position;
		});
	});
}

Fancybox.bind('[data-fancybox]', {
	// Your custom options
});

// Button hover effect
// https://codepen.io/kjbrum/pen/wBBLXx
// function hoverOnMouse(buttons) {
// 	buttons.forEach(button => {
// 		button.addEventListener('mouseenter', event => {
// 			const target = event.currentTarget;
// 			let parentOffset = target.getBoundingClientRect();
// 			let relX = event.clientX - parentOffset.x;
// 			let relY = event.clientY - parentOffset.y;
// 			const hoverElement = target.querySelector('span');
// 			hoverElement.style.cssText = `top:${relY}px; left:${relX}px; `;
// 		});
// 	});
// }
// hoverOnMouse(buttons);

// jQuery(document).ready(function ($) {
// 	var $window = $(window), // Основное окно
// 		$target = $('#fixed_scroll'), // Блок, который нужно фиксировать при прокрутке
// 		$bottom = $('#footer'), // Нижний блок, за который нельзя заходить
// 		$top = $target.offset().top, // Определяем координаты верха нужного блока
// 		$height = $top + $target.outerHeight(), // Определяем координаты низа $target блока // Блок, который нужно фиксировать при прокрутке
// 		$bottom = $bottom.offset().top; // Определяем координаты низа нижнего блока // Нижний блок, за который нельзя заходить

// 	$window.on('scroll', function () {
// 		// Как далеко вниз прокрутили страницу
// 		var scrollTop = window.pageYOffset || document.documentElement.scrollTop;

// 		// Если прокрутили скролл ниже макушки нужного блока, но не ниже нижнего блока, включаем ему фиксацию
// 		if (scrollTop > $top && scrollTop + $height < $bottom) {
// 			$target.css({
// 				position: 'fixed',
// 				top: '0px',
// 				//width : '1%', // Может пригодиться, если блок не имеет чёткого width
// 			});

// 			// Докрутили до низа
// 		} else if (scrollTop > $top && scrollTop + $height > $bottom) {
// 			// Координата верха: куда нельзя заходить - минус верх - минус высота блока рекламы
// 			var top = $bottom - scrollTop - $height;

// 			$target.css({
// 				position: 'fixed',
// 				top: top,
// 			});
// 		}
// 		// Иначе возвращаем всё назад
// 		else {
// 			$target.attr('style', '');
// 		}
// 	});
// });
