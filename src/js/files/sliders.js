/*
Документация по работе в шаблоне:
Документация слайдера: https://swiperjs.com/
Сниппет(HTML): swiper
*/

// Подключаем слайдер Swiper из node_modules
// При необходимости подключаем дополнительные модули слайдера, указывая их в {} через запятую
// Пример: { Navigation, Autoplay }
import Swiper from 'swiper';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
/*
Основниые модули слайдера:
Navigation, Pagination, Autoplay,
EffectFade, Lazy, Manipulation
Подробнее смотри https://swiperjs.com/
*/

// Стили Swiper
// Базовые стили
// import '../../scss/base/swiper.scss';
// Полный набор стилей из scss/libs/swiper.scss
// import '../../scss/libs/swiper.scss';
// Полный набор стилей из node_modules
// import 'swiper/css';

// Инициализация слайдеров
function initSliders() {
	// Перечень слайдеров
	// Проверяем, есть ли слайдер на стронице
	if (
		document.querySelector('.js-banner-main-slider') ||
		document.querySelector('.js-banner-main-current-slider') ||
		document.querySelector('.js-slider') ||
		document.querySelector('.js-foto-slider') ||
		document.querySelector('.js-history-slider') ||
		document.querySelector('.js-directions-slider') ||
		document.querySelector('.js-partners-slider') ||
		document.querySelector('.js-reviews-main-slider') ||
		document.querySelector('.js-club-slider') ||
		document.querySelector('.hall-universal__slider')
	) {
		// Указываем скласс нужного слайдера
		// Создаем слайдер
		const swiper1 = new Swiper('.js-banner-main-slider', {
			modules: [Navigation, Pagination, Autoplay],
			spaceBetween: 1,
			slidesPerView: 1,
			navigation: {
				nextEl: '.js-banner-main-slider-next',
				prevEl: '.js-banner-main-slider-prev',
			},
			pagination: {
				el: '.js-banner-main-slider-pagination',
				clickable: true,
			},
		});
		const mainCurrentSlider = new Swiper('.banner-main-current-slider', {
			modules: [Navigation, Pagination, Autoplay],
			spaceBetween: 1,
			slidesPerView: 1,
			navigation: {
				nextEl: '.banner-main-current-slider-next',
				prevEl: '.banner-main-current-slider-prev',
			},
			pagination: {
				el: '.banner-main-current-pagination',
				clickable: true,
			},
		});
		const hallCurrentSlider = new Swiper('.hall-universal__slider', {
			modules: [Navigation, Pagination, Autoplay],
			spaceBetween: 1,
			slidesPerView: 1,
			navigation: {
				nextEl: '.hall-universal__slider-next',
				prevEl: '.hall-universal__slider-prev',
			},
			pagination: {
				el: '.hall-universal__slider-pagination',
				clickable: true,
			},
		});

		const swiper2 = new Swiper('.js-slider', {
			modules: [Navigation, Pagination],
			spaceBetween: 1,
			slidesPerView: 1,
			navigation: {
				nextEl: '.js-slider-next',
				prevEl: '.js-slider-prev',
			},
			pagination: {
				el: '.js-slider-pagination',
				clickable: true,
			},
		});

		const swiper3 = new Swiper('.js-foto-slider', {
			modules: [Navigation, Pagination],
			spaceBetween: 10,
			slidesPerView: 'auto',

			navigation: {
				nextEl: '.js-foto-next',
				prevEl: '.js-foto-prev',
			},
			breakpoints: {
				1301: {
					spaceBetween: 20,
					slidesPerView: 4,
				},
				1201: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				991: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				860: {
					spaceBetween: 10,
					slidesPerView: 2,
				},
			},
		});

		const swiper4 = new Swiper('.js-history-slider', {
			modules: [Navigation, Pagination, Autoplay],

			spaceBetween: 20,
			slidesPerView: 1,
			navigation: {
				nextEl: '.js-history-slider-next',
				prevEl: '.js-history-slider-prev',
			},
		});

		const swiper5 = new Swiper('.js-directions-slider', {
			modules: [Navigation, Pagination, Autoplay],
			infinite: false,
			spaceBetween: 10,
			slidesPerView: 'auto',
			navigation: {
				nextEl: '.js-directions-slider-next',
				prevEl: '.js-directions-slider-prev',
			},
			breakpoints: {
				1200: {
					spaceBetween: 20,
					slidesPerView: 4,
				},
				991: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
			},
		});
		// const swiper6 = new Swiper('.js-partners-slider', {
		// 	modules: [Navigation, Pagination],

		// 	// spaceBetween: 10,
		// 	slidesPerView: 1,
		// 	navigation: {
		// 		nextEl: '.js-partners-next',
		// 		prevEl: '.js-partners-prev',
		// 	},
		// 	breakpoints: {
		// 		1550: {
		// 			spaceBetween: 20,
		// 			slidesPerView: 7,
		// 		},
		// 		1200: {
		// 			spaceBetween: 20,
		// 			slidesPerView: 6,
		// 		},
		// 		991: {
		// 			spaceBetween: 20,
		// 			slidesPerView: 5,
		// 		},
		// 		768: {
		// 			spaceBetween: 20,
		// 			slidesPerView: 3,
		// 		},
		// 		568: {
		// 			spaceBetween: 10,
		// 			slidesPerView: 3,
		// 		},
		// 		450: {
		// 			spaceBetween: 10,
		// 			slidesPerView: 2,
		// 		},
		// 	},
		// });

		// const swiper7 = new Swiper('.js-reviews-main-slider', {
		// 	modules: [Navigation, Pagination, Autoplay],
		// 	infinite: false,
		// 	spaceBetween: 20,
		// 	slidesPerView: 1,
		// 	// slidesPerView: 1,
		// 	navigation: {
		// 		nextEl: '.js-reviews-main-slider-next',
		// 		prevEl: '.js-reviews-main-slider-prev',
		// 	},
		// 	pagination: {
		// 		el: '.js-reviews-main-slider-pagination',
		// 		clickable: true,
		// 	},
		// 	breakpoints: {
		// 		991: {
		// 			spaceBetween: 20,
		// 			slidesPerView: 2,
		// 		},
		// 		798: {
		// 			spaceBetween: 20,
		// 			slidesPerView: 2,
		// 		},
		// 	},
		// });

		const swiper8 = new Swiper('.js-club-slider', {
			modules: [Navigation, Pagination, Autoplay],
			infinite: false,
			spaceBetween: 10,
			slidesPerView: 'auto',
			navigation: {
				nextEl: '.js-club-slider-next',
				prevEl: '.js-club-slider-prev',
			},
			breakpoints: {
				1550: {
					spaceBetween: 20,
					slidesPerView: 5,
				},
				1200: {
					spaceBetween: 20,
					slidesPerView: 4,
				},
			},
		});

		const swiper11 = new Swiper('.projects__swiper', {
			modules: [Navigation, Pagination],
			// slidesPerView: 'auto',
			slidesPerView: 1,
			spaceBetween: 22,
			breakpoints: {
				991: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				600: {
					spaceBetween: 20,
					slidesPerView: 2,
				},
			},

			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev',
			},
		});
		const swiper12 = new Swiper('.directions__swiper', {
			modules: [Navigation, Pagination],
			spaceBetween: 22,
			slidesPerView: 1,
			// slidesPerView: 'auto',
			breakpoints: {
				991: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				600: {
					spaceBetween: 20,
					slidesPerView: 2,
				},
			},
			navigation: {
				nextEl: '.swiper-button-next',
				prevEl: '.swiper-button-prev',
			},
		});
	}
}
// Скролл на базе слайдера (по классу swiper_scroll для оболочки слайдера)
function initSlidersScroll() {
	let sliderScrollItems = document.querySelectorAll('.swiper_scroll');
	if (sliderScrollItems.length > 0) {
		for (let index = 0; index < sliderScrollItems.length; index++) {
			const sliderScrollItem = sliderScrollItems[index];
			const sliderScrollBar =
				sliderScrollItem.querySelector('.swiper-scrollbar');
			const sliderScroll = new Swiper(sliderScrollItem, {
				observer: true,
				observeParents: true,
				direction: 'vertical',
				slidesPerView: 'auto',
				freeMode: {
					enabled: true,
				},
				scrollbar: {
					el: sliderScrollBar,
					draggable: true,
					snapOnRelease: false,
				},
				mousewheel: {
					releaseOnEdges: true,
				},
			});
			sliderScroll.scrollbar.updateSize();
		}
	}
}

window.addEventListener('DOMContentLoaded', function (e) {
	// Запуск инициализации слайдеров
	initSliders();
	// Запуск инициализации скролла на базе слайдера (по классу swiper_scroll)
	// initSlidersScroll();
});
