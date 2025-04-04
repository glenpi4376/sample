document.addEventListener("DOMContentLoaded", (): void => {
  const searchInput: HTMLInputElement | null = document.querySelector('.search-input');
  const architectCards: NodeListOf<HTMLElement> = document.querySelectorAll('.turnkey-cards');
  const interiorDesCards: NodeListOf<HTMLElement> = document.querySelectorAll('.interior-cards');
  const consultantCards: NodeListOf<HTMLElement> = document.querySelectorAll('.consultants-cards');
  const searchRes: HTMLElement | null = document.querySelector('.search-results');

  interface SwiperOptions {
    pagination: {
      el: Element | null;
      clickable: boolean;
      dynamicBullets: boolean;
    };
    navigation: {
      nextEl: Element | null;
      prevEl: Element | null;
    };
    loop: boolean;
    autoHeight: boolean;
    centeredSlides: boolean;
    effect: string;
    speed: number;
    // autoplay: {
    //   delay: number;
    //   disableOnInteraction: boolean;
    // };
  }

  const swipers: NodeListOf<Element> = document.querySelectorAll('.mySwiper');
  
  swipers.forEach((swiperElement: Element): void => {
    const swiperOptions: SwiperOptions = {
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
    new (window as any).Swiper(swiperElement, swiperOptions);
  });

  const saveButtons: NodeListOf<HTMLElement> = document.querySelectorAll('.img-save');
  const savedButtons: NodeListOf<HTMLElement> = document.querySelectorAll('.img-saved');
  
  saveButtons.forEach((saveBtn: HTMLElement, index: number): void => {
    saveBtn.addEventListener('click', (): void => {
      saveBtn.classList.remove('d-block');
      saveBtn.classList.add('d-none');
      
      const savedBtn = savedButtons[index];
      if (savedBtn) {
        savedBtn.classList.remove('d-none');
        savedBtn.classList.add('d-block');
        savedBtn.classList.add('save-animation');
      }
      
      localStorage.setItem(`architect-${index}`, 'saved');
    });
  });
  
  savedButtons.forEach((savedBtn: HTMLElement, index: number): void => {
    savedBtn.addEventListener('click', (): void => {
      savedBtn.classList.remove('d-block');
      savedBtn.classList.add('d-none');
      
      const saveBtn = saveButtons[index];
      if (saveBtn) {
        saveBtn.classList.remove('d-none');
        saveBtn.classList.add('d-block');
        saveBtn.classList.add('unsave-animation');
      }
      
      localStorage.removeItem(`architect-${index}`);
    });
  });
  
  document.querySelectorAll('.img-save, .img-saved').forEach((btn: Element): void => {
    btn.addEventListener('animationend', (): void => {
      (btn as HTMLElement).classList.remove('save-animation');
      (btn as HTMLElement).classList.remove('unsave-animation');
    });
  });
});


declare namespace Swiper {
  interface SwiperInstance {
    new (element: Element, options: any): any;
  }
}