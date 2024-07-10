/*
Документация по работе в шаблоне:
Документация слайдера: https://swiperjs.com/
Сниппет(HTML): swiper
*/

// Подключаем слайдер Swiper из node_modules
// При необходимости подключаем дополнительные модули слайдера, указывая их в {} через запятую
// Пример: { Navigation, Autoplay }
import Swiper from 'swiper';
import {
	Autoplay,
	FreeMode,
	Mousewheel,
	Navigation,
	Pagination,
	Scrollbar,
	Thumbs,
} from 'swiper/modules';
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
		document.querySelector('.js-banner-concept-slider') ||
		document.querySelector('.card__swiper') ||
		document.querySelector('.js-foto-slider') ||
		document.querySelector('.js-history-slider') ||
		document.querySelector('.history__slider') ||
		document.querySelector('.js-directions-slider') ||
		document.querySelector('.certificates__slider') ||
		document.querySelector('.partners__slider') ||
		document.querySelector('.js-reviews-main-slider') ||
		document.querySelector('.insta__slider') ||
		document.querySelector('.js-club-slider') ||
		document.querySelector('.hall-universal__slider') ||
		document.querySelector('.club-card__slider') ||
		document.querySelector('.trainer__slider') ||
		document.querySelector('.directions-slider') ||
		document.querySelector('.projects__swiper') ||
		document.querySelector('.previous-slider') ||
		document.querySelector('.product-slider') ||
		document.querySelector('.accompany-slider') ||
		document.querySelector('.characteristic-slider') ||
		document.querySelector('.gallery-slider')
	) {
		// Указываем класс нужного слайдера
		// Создаем слайдер
		const bannerSlider = new Swiper('.js-banner-main-slider', {
			modules: [Navigation, Pagination, Autoplay],
			slidesPerView: 1,
			navigation: {
				nextEl: '.js-banner-main-slider-next',
				prevEl: '.js-banner-main-slider-prev',
			},
			pagination: {
				el: '.js-banner-main-slider-pagination',
				clickable: true,
			},
			autoplay: {
				delay: 100_000_000,
				disableOnInteraction: false,
			},
		});
		const conceptBannerSlider = new Swiper('.js-banner-concept-slider', {
			modules: [Navigation, Pagination, Autoplay],
			spaceBetween: 1,
			slidesPerView: 1,
			navigation: {
				nextEl: '.js-banner-concept-slider-next',
				prevEl: '.js-banner-concept-slider-prev',
			},
			pagination: {
				el: '.js-banner-concept-slider-pagination',
				clickable: true,
			},
			autoplay: {
				delay: 100_000_000,
				disableOnInteraction: false,
			},
		});
		const cardSwiper = new Swiper('.card__swiper', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 'auto',
			freeMode: true,
			scrollbar: {
				el: '.card__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 16,
					slidesPerView: 4,
				},
				1201: {
					slidesPerView: 4,
				},
				991: {
					slidesPerView: 3,
				},
			},
		});
		const photoSlider = new Swiper('.js-foto-slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 'auto',
			freeMode: true,
			scrollbar: {
				el: '.foto__scrollbar',
				hide: false,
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
					slidesPerView: 3,
				},
			},
		});
		const gallerySlider = new Swiper('.gallery-slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 'auto',
			freeMode: true,
			scrollbar: {
				el: '.gallery__scrollbar',
				hide: false,
			},
		});
		const historySlider = new Swiper('.history__slider', {
			modules: [Navigation, Pagination],
			slidesPerView: 'auto',
			spaceBetween: 24,
			navigation: {
				nextEl: '.js-history-slider-next',
				prevEl: '.js-history-slider-prev',
			},
			pagination: {
				el: '.js-history-pagination',
				clickable: true,
			},
		});
		const historyPageSlider = new Swiper('.js-history-slider', {
			modules: [Navigation, Pagination],
			slidesPerView: 'auto',
			spaceBetween: 24,
			navigation: {
				nextEl: '.js-history-next',
				prevEl: '.js-history-prev',
			},
			pagination: {
				el: '.js-history-pagination',
				clickable: true,
			},
		});
		const directionSlider = new Swiper('.js-directions-slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 'auto',
			freeMode: true,
			scrollbar: {
				el: '.directions__scrollbar',
				hide: false,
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
		const managementSlider = new Swiper('.management__swiper', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 'auto',
			freeMode: true,
			spaceBetween: 16,
			scrollbar: {
				el: '.management__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 16,
					slidesPerView: 4,
				},
				1201: {
					spaceBetween: 16,
					slidesPerView: 4,
				},
				991: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				860: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				450: {
					spaceBetween: 8,
					slidesPerView: 2,
				},
			},
		});
		const certificatesSlider = new Swiper('.certificates__slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 'auto',
			freeMode: true,
			spaceBetween: 16,
			scrollbar: {
				el: '.certificates__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 16,
					slidesPerView: 5,
				},
				1201: {
					spaceBetween: 16,
					slidesPerView: 4,
				},
				991: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				860: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				450: {
					spaceBetween: 8,
					slidesPerView: 2,
				},
			},
		});
		const partnersSlider = new Swiper('.partners__slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 2,
			freeMode: true,
			spaceBetween: 16,
			scrollbar: {
				el: '.partners__scrollbar',
				hide: false,
			},
			breakpoints: {
				1400: {
					spaceBetween: 16,
					slidesPerView: 7,
				},
				1301: {
					spaceBetween: 16,
					slidesPerView: 5,
				},
				1201: {
					spaceBetween: 16,
					slidesPerView: 4,
				},
				991: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				860: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				450: {
					spaceBetween: 8,
					slidesPerView: 2,
				},
			},
		});
		const reviewsSwiper = new Swiper('.reviews-main__slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 'auto',
			freeMode: true,
			scrollbar: {
				el: '.reviews-main__scrollbar',
				hide: false,
			},
			breakpoints: {
				1401: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				1201: {
					slidesPerView: 2,
				},
				991: {
					slidesPerView: 2,
				},
				860: {
					spaceBetween: 16,
					slidesPerView: 2,
				},
				450: {
					spaceBetween: 8,
					slidesPerView: 1,
				},
			},
		});
		const instagramSlider = new Swiper('.insta__slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 10,
			slidesPerView: 'auto',
			freeMode: true,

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
					slidesPerView: 3,
				},
			},
			// pagination: {
			// 	el: '.insta__pagination',
			// 	clickable: true,
			// },
			scrollbar: {
				el: '.insta__scrollbar',
				hide: false,
			},
		});
		const hallCurrentSlider = new Swiper('.hall-universal__slider', {
			modules: [Navigation, Pagination, Autoplay],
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
		const swiper8 = new Swiper('.js-club-slider', {
			modules: [Navigation, Pagination, Scrollbar, FreeMode],
			spaceBetween: 16,
			slidesPerView: 'auto',
			freeMode: true,
			scrollbar: {
				el: '.club__scrollbar',
				hide: false,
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
				991: {
					spaceBetween: 20,
					slidesPerView: 3,
				},
				630: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
			},
		});
		const trainerSlider = new Swiper('.trainer__slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 'auto',
			freeMode: true,
			spaceBetween: 16,
			scrollbar: {
				el: '.trainer__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 34,
					slidesPerView: 4,
				},
				1201: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				991: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
			},
		});
		const clubCardSlider = new Swiper('.club-card__slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 'auto',
			freeMode: true,
			spaceBetween: 16,
			scrollbar: {
				el: '.club-card__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 25,
					slidesPerView: 5,
				},
				1201: {
					spaceBetween: 16,
					slidesPerView: 4,
				},
				991: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				860: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				450: {
					spaceBetween: 8,
					slidesPerView: 2,
				},
			},
		});
		const directionsSlider = new Swiper('.directions-slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 3,
			freeMode: true,
			scrollbar: {
				el: '.directions-slider__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				1201: {
					slidesPerView: 3,
				},
				991: {
					slidesPerView: 2,
				},
				450: {
					slidesPerView: 2,
				},
				320: {
					spaceBetween: 16,
					slidesPerView: 1,
				},
			},
		});
		const projectsSlider = new Swiper('.projects__swiper', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			spaceBetween: 16,
			slidesPerView: 3,
			freeMode: true,
			scrollbar: {
				el: '.projects__scrollbar',
				hide: false,
			},
			breakpoints: {
				1301: {
					spaceBetween: 16,
					slidesPerView: 3,
				},
				1201: {
					slidesPerView: 3,
				},
				991: {
					slidesPerView: 2,
				},
				450: {
					slidesPerView: 'auto',
				},
				320: {
					spaceBetween: 16,
					slidesPerView: 'auto',
				},
			},
		});
		const previousSlider = new Swiper('.previous-slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 'auto',
			freeMode: true,
			spaceBetween: 20,
			scrollbar: {
				el: '.previous__scrollbar',
				hide: false,
			},
		});
		const accompanySlider = new Swiper('.accompany-slider', {
			modules: [Navigation, Pagination, FreeMode, Scrollbar],
			slidesPerView: 'auto',
			freeMode: true,
			spaceBetween: 16,
			threshold: 50,
			pagination: {
				el: '.product-slider__pagination ',
			},
			scrollbar: {
				el: '.accompany__scrollbar',
				hide: false,
			},
		});
		const productSlider = new Swiper('.product-slider', {
			modules: [Navigation, Pagination, Scrollbar, Mousewheel],
			slidesPerView: 'auto',
			spaceBetween: 16,
			threshold: 5,
			mousewheel: true,
			pagination: {
				el: '.product-slider__pagination',
			},
		});
		const characteristicSlider = new Swiper('.slider-thumb', {
			modules: [
				Navigation,
				Pagination,
				Scrollbar,
				Thumbs,
				Navigation,
				Mousewheel,
			],
			direction: 'vertical',
			loop: true,
			slidesPerView: 5,
			spaceBetween: 10,
			freeMode: true,
			watchSlidesProgress: true,
			mousewheel: true,
		});
		const characteristicSliderThumb = new Swiper('.slider-general', {
			modules: [Navigation, Pagination, Scrollbar, Thumbs, Navigation],
			slidesPerView: 1,
			loop: true,
			spaceBetween: 10,
			thumbs: {
				swiper: characteristicSlider,
			},
			pagination: {
				el: '.slider-general__pagination',
				hide: false,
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
