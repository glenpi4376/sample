import { Component } from '@angular/core';

declare global {
  interface Window {
    Swiper: any;
  }
}

@Component({
  selector: 'app-porfolio',
  standalone: true,
  imports: [],
  templateUrl: './porfolio.component.html',
  styleUrl: './porfolio.component.scss'
})
export class PorfolioComponent {
  ngoninit() {
     let outerSwiper = this.initializeOuterSwiper();
    setTimeout( ()=> {
        this.initializeInnerSwipers();
    }, 100);
    this.initializeReviewSwiper();
  }
   initializeOuterSwiper() {
    var swiperElement = document.querySelector('.myOuterSwiper');
    if (!swiperElement)
        return null;
    var SwiperClass = window.Swiper;
    var swiper = new SwiperClass(swiperElement, {
        slidesPerView: 1.2,
        spaceBetween: 13,
        loop: true,
        centeredSlides: false,
        effect: 'slide',
        speed: 400,
        breakpoints: {
            576: {
                slidesPerView: 1.8,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2.2,
                spaceBetween: 15,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 20,
            }
        },
        navigation: {
            nextEl: ".outer-swiper-next",
            prevEl: ".outer-swiper-prev",
        },
        initialSlide: 0,
        noSwiping: false,
        noSwipingClass: 'swiper-no-swiping',
    });
    (swiperElement as any).swiper = swiper;
    var prevButton = document.querySelector('.outer-swiper-prev');
    var nextButton = document.querySelector('.outer-swiper-next');
    if (prevButton)
        prevButton.addEventListener('click', function () { return swiper.slidePrev(); });
    if (nextButton)
        nextButton.addEventListener('click', function () { return swiper.slideNext(); });
    return swiper;
}
 initializeInnerSwipers() {
    var swiperElements = document.querySelectorAll('.featured-projects-inner-swiper');
    swiperElements.forEach(function (swiperElement) {
        if (!swiperElement.querySelector('.swiper-pagination')) {
            var paginationDiv = document.createElement('div');
            paginationDiv.className = 'swiper-pagination';
            swiperElement.appendChild(paginationDiv);
        }
        (swiperElement as HTMLElement).style.touchAction = 'pan-y';
        var SwiperClass = window.Swiper;
        var innerSwiper = new SwiperClass(swiperElement, {
            loop: true,
            autoHeight: true,
            centeredSlides: true,
            effect: 'slide',
            speed: 400,
            nested: true,
            touchStartPreventDefault: false,
            pagination: {
                el: swiperElement.querySelector('.swiper-pagination'),
                clickable: true,
            },
            navigation: {
                nextEl: swiperElement.querySelector('.swiper-button-next'),
                prevEl: swiperElement.querySelector('.swiper-button-prev'),
            },
        });
        (swiperElement as any).swiper = innerSwiper;
    });
}
 initializeReviewSwiper() {
    var swiperElement = document.querySelector('.reviewSwiper');
    if (!swiperElement)
        return;
    var SwiperClass = window.Swiper;
    var swiper = new SwiperClass(swiperElement, {
        slidesPerView: 1.2,
        spaceBetween: 13,
        loop: true,
        centeredSlides: false,
        effect: 'slide',
        speed: 400,
        breakpoints: {
            576: {
                slidesPerView: 1.8,
                spaceBetween: 20,
            },
            768: {
                slidesPerView: 2.2,
                spaceBetween: 15,
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 20,
            }
        },
        navigation: {
            nextEl: ".review-swiper-right",
            prevEl: ".review-swiper-left",
        },
        initialSlide: 0,
    });
    var prevButton = document.querySelector('.review-swiper-left');
    var nextButton = document.querySelector('.review-swiper-right');
    if (prevButton)
        prevButton.addEventListener('click', function () { return swiper.slidePrev(); });
    if (nextButton)
        nextButton.addEventListener('click', function () { return swiper.slideNext(); });
}
//  setupVideoFunctionality() {
//     var playPauseBtn = document.querySelector('.showreel-play-pause-btn');
//     var showReelVideo = document.querySelector('.showreel-video');
//     if (!playPauseBtn || !showReelVideo)
//         return;
//     showReelVideo.pause();
//     playPauseBtn.style.position = 'absolute';
//     playPauseBtn.style.top = '55%';
//     playPauseBtn.style.left = '50%';
//     playPauseBtn.style.transform = 'translate(-50%, -50%)';
//     playPauseBtn.style.cursor = 'pointer';
//     playPauseBtn.style.zIndex = '2';
//     playPauseBtn.style.transition = 'opacity 0.3s ease';
//     var videoContainer = showReelVideo.parentElement;
//     if (videoContainer) {
//         videoContainer.style.position = 'relative';
//     }
//     var playVideo = function () {
//         showReelVideo.play();
//         playPauseBtn.style.opacity = '0';
//         setTimeout(function () { return playPauseBtn.style.display = 'none'; }, 300);
//     };
//     var pauseVideo = function () {
//         showReelVideo.pause();
//         playPauseBtn.style.display = 'block';
//         setTimeout(function () { return playPauseBtn.style.opacity = '1'; }, 10);
//     };
//     playPauseBtn.addEventListener('click', playVideo);
//     showReelVideo.addEventListener('click', function () {
//         if (showReelVideo.paused) {
//             playVideo();
//         }
//         else {
//             pauseVideo();
//         }
//     });
//     showReelVideo.addEventListener('ended', pauseVideo);
// }

}
