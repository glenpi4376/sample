document.addEventListener("DOMContentLoaded", function () {
    var searchInput = document.querySelector('.search-input');
    var architectCards = document.querySelectorAll('.turnkey-cards');
    var interiorDesCards = document.querySelectorAll('.interior-cards');
    var consultantCards = document.querySelectorAll('.consultants-cards');
    var searchRes = document.querySelector('.search-results');
    var swipers = document.querySelectorAll('.mySwiper');
    swipers.forEach(function (swiperElement) {
        var swiperOptions = {
            pagination: {
                el: swiperElement.querySelector('.swiper-pagination'),
                clickable: true,
                dynamicBullets: false,
            },
            navigation: {
                nextEl: swiperElement.querySelector('.swiper-button-next'),
                prevEl: swiperElement.querySelector('.swiper-button-prev'),
            },
            loop: true,
            autoHeight: true,
            centeredSlides: true,
            effect: 'slide',
            speed: 400,
            // autoplay: {
            //   delay: 3500,
            //   disableOnInteraction: false,
            // },
        };
        new window.Swiper(swiperElement, swiperOptions);
    });
    var saveButtons = document.querySelectorAll('.img-save');
    var savedButtons = document.querySelectorAll('.img-saved');
    saveButtons.forEach(function (saveBtn, index) {
        saveBtn.addEventListener('click', function () {
            saveBtn.classList.remove('d-block');
            saveBtn.classList.add('d-none');
            var savedBtn = savedButtons[index];
            if (savedBtn) {
                savedBtn.classList.remove('d-none');
                savedBtn.classList.add('d-block');
                savedBtn.classList.add('save-animation');
            }
            localStorage.setItem("architect-".concat(index), 'saved');
        });
    });
    savedButtons.forEach(function (savedBtn, index) {
        savedBtn.addEventListener('click', function () {
            savedBtn.classList.remove('d-block');
            savedBtn.classList.add('d-none');
            var saveBtn = saveButtons[index];
            if (saveBtn) {
                saveBtn.classList.remove('d-none');
                saveBtn.classList.add('d-block');
                saveBtn.classList.add('unsave-animation');
            }
            localStorage.removeItem("architect-".concat(index));
        });
    });
    document.querySelectorAll('.img-save, .img-saved').forEach(function (btn) {
        btn.addEventListener('animationend', function () {
            btn.classList.remove('save-animation');
            btn.classList.remove('unsave-animation');
        });
    });
});
