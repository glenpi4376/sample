document.addEventListener("DOMContentLoaded", () => {
    // Swiper initialization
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
          loop: false,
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

    const countryCode = document.querySelector('.country-code') as HTMLElement | null;
    const dropdown = document.querySelector('.drop-down') as HTMLElement | null;
    const phoneNumberInput = document.querySelector('.phone-number') as HTMLInputElement | null;
    const phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button') as HTMLButtonElement | null;
    const signUpText = document.querySelector('.signup-login-text') as HTMLElement | null;
    const OTPWrapper = document.querySelector('.Enter-OTP-wrapper') as HTMLElement | null;
    const mobileWrapper = document.querySelector('.mobile-wrapper') as HTMLElement | null;

    interface ValidationRule {
        minLength: number;
        maxLength: number;
        errorMessage: string;
    }

    const countryValidation: Record<string, ValidationRule> = {
        '+91': {
            minLength: 10,
            maxLength: 10,
            errorMessage: 'Please enter a valid 10-digit mobile number for India'
        },
        '+971': {
            minLength: 12,
            maxLength: 12,
            errorMessage: 'Please enter a valid mobile number for UAE (9-12 digits)'
        },
        'default': {
            minLength: 10,
            maxLength: 10,
            errorMessage: 'Please enter a valid mobile number'
        }
    };

    if (phoneNumberLoginButton) {
        phoneNumberLoginButton.disabled = true;
    }

    countryCode?.addEventListener("click", () => {
        dropdown?.classList.toggle('active');
    });

    document.addEventListener("click", (e: MouseEvent) => {
        const target = e.target as Node;
        if (countryCode && dropdown && !countryCode.contains(target) && !dropdown.contains(target)) {
            dropdown.classList.remove('active');
        }
    });

    document.querySelectorAll('.drop-down-value').forEach((item) => {
        item.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            const selectedCode = target.textContent?.trim() || '';
            if (countryCode) {
                countryCode.textContent = selectedCode;
                countryCode.classList.add('active');
            }
            dropdown?.classList.remove('active');

            if (phoneNumberInput) {
                phoneNumberInput.value = '';
            }

            if (phoneNumberLoginButton) {
                phoneNumberLoginButton.disabled = true;
                phoneNumberLoginButton.classList.remove('active');
            }
        });
    });

    phoneNumberInput?.addEventListener('input', function (this: HTMLInputElement) {
        this.value = this.value.replace(/\D/g, ''); 

        const currentCountryCode = countryCode?.textContent?.trim() || 'default';
        const validationRules = countryValidation[currentCountryCode] || countryValidation['default'];

        if (this.value.length > validationRules.maxLength) {
            this.value = this.value.slice(0, validationRules.maxLength);
        }

        if (phoneNumberLoginButton) {
            if (this.value.length >= validationRules.minLength) {
                phoneNumberLoginButton.disabled = false;
                phoneNumberLoginButton.classList.add('active');
            } else {
                phoneNumberLoginButton.disabled = true;
                phoneNumberLoginButton.classList.remove('active');
            }
        }

        this.classList.toggle('has-value', this.value.trim() !== '');
    });

    phoneNumberLoginButton?.addEventListener('click', () => {
        mobileWrapper?.classList.replace('d-flex', 'd-none');
        signUpText?.classList.replace('d-flex', 'd-none');
        OTPWrapper?.classList.replace('d-none', 'd-block');
        // Start timer when OTP screen is shown
        startTimer();
    });

    //Email Validation
    const emailInput = document.getElementById('email') as HTMLInputElement | null;
    const emailSendButton = document.getElementById('send') as HTMLButtonElement | null;

    emailInput?.addEventListener('input', function (this: HTMLInputElement) {
        // Email validation regex pattern
        const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
        const isValid = emailPattern.test(this.value);
        
        if (emailSendButton) {
            emailSendButton.disabled = !isValid;
            if (isValid) {
                emailSendButton.classList.add('active');
            } else {
                emailSendButton.classList.remove('active');
            }
        }
        
        this.classList.toggle('is-invalid', this.value !== '' && !isValid);
        this.classList.toggle('has-value', this.value.trim() !== '');
    });

    // OTP Logic
    const inputs = document.querySelectorAll('.number-input-wrapper input') as NodeListOf<HTMLInputElement>;
    const otpContinueBtn = document.querySelector('.otp-continue-button') as HTMLButtonElement | null;
    const otperrorMsg = document.querySelector('.otp-invalid-message') as HTMLElement | null;

    otpContinueBtn?.setAttribute("disabled", "true");

    inputs.forEach(input => {
        input.setAttribute('maxlength', '1');
        input.setAttribute('inputmode', 'numeric');
        input.setAttribute('autocomplete', 'one-time-code');

        input.addEventListener('input', function (this: HTMLInputElement) {
            this.value = this.value.replace(/\D/g, '');
            this.classList.toggle('filled', this.value.length > 0);

            const nextInputId = this.dataset.next;
            const nextInput = nextInputId ? document.getElementById(nextInputId) as HTMLInputElement : null;
            if (nextInput && this.value) {
                nextInput.focus();
            }
            checkOTPCompletion();
        });

        input.addEventListener('keydown', function (this: HTMLInputElement, e: KeyboardEvent) {
            if (e.key === 'Backspace' && !this.value) {
                const prevId = this.getAttribute('digit-prev');
                const prevInput = prevId ? document.getElementById(prevId) as HTMLInputElement | null : null;
                prevInput?.focus();
            }
        });

        input.addEventListener('focus', function (this: HTMLInputElement) {
            setTimeout(() => this.select(), 0);
        });
    });

    function checkOTPCompletion(): void {
        const filledInputs = Array.from(inputs).filter(input => input.value.length > 0);
        const otpValue = Array.from(inputs).map(input => input.value).join('');

        if (filledInputs.length === inputs.length) {
            if (otpValue === '0000') {
                otperrorMsg?.classList.remove('d-none');
                inputs.forEach(input => input.classList.add('border-danger'));
            } else {
                otpContinueBtn?.classList.add('active');
                otpContinueBtn?.removeAttribute("disabled");
                otperrorMsg?.classList.add('d-none');
                inputs.forEach(input => input.classList.remove('border-danger'));
            }
        } else {
            otpContinueBtn?.classList.remove('active');
            otpContinueBtn?.setAttribute("disabled", "true");
            otperrorMsg?.classList.add('d-none');
            inputs.forEach(input => input.classList.remove('border-danger'));
        }
    }

    inputs[0]?.addEventListener('paste', function (e: ClipboardEvent) {
        e.preventDefault();
        const pastedData = e.clipboardData?.getData('text') || '';
        if (/^\d+$/.test(pastedData)) {
            const digits = pastedData.split('');
            inputs.forEach((input, index) => {
                if (digits[index]) {
                    input.value = digits[index];
                    input.classList.add('filled');
                    inputs[index + 1]?.focus();
                }
            });
            checkOTPCompletion();
        }
    });
    
    // Toggle divs functionality
    function toggleDivs(): void {
        const selectedValue = (document.querySelector('input[name="options"]:checked') as HTMLInputElement).value;
        
        const div1 = document.getElementById('div1') as HTMLDivElement;
        const div2 = document.getElementById('div2') as HTMLDivElement;
        
        const phoneNumberInput = document.querySelector('.phone-number') as HTMLInputElement;
        const phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button') as HTMLButtonElement;
        const emailInput = document.getElementById('email') as HTMLInputElement;
        const emailSendButton = document.getElementById('send') as HTMLButtonElement;
        
        if (selectedValue === 'showDiv1') {
            div1.classList.remove('hidden');
            div2.classList.add('hidden');
            
            emailInput.value = '';
            emailSendButton.disabled = true;
            emailSendButton.classList.remove('active');
        } else if (selectedValue === 'showDiv2') {
            div2.classList.remove('hidden');
            div1.classList.add('hidden');
            
            phoneNumberInput.value = '';
            phoneNumberLoginButton.disabled = true;
            phoneNumberLoginButton.classList.remove('active');
        }
    }
    
    document.querySelectorAll('input[name="options"]').forEach(radio => {
        radio.addEventListener('change', toggleDivs);
    });
    
    // TIMER functionality
    const resendOtpBtn = document.querySelector('.Resend-OTP') as HTMLElement | null;
    const otpTimerElement = document.querySelector('.OTP-timer') as HTMLElement | null;
    const timerDisplayElement = document.getElementById('some_div') as HTMLElement | null;
    const TOTAL_TIME = 20;
    let timeLeft = TOTAL_TIME;
    let timerInterval: number | null = null;
    
    if (timerDisplayElement) {
        timerDisplayElement.style.display = 'block';
        timerDisplayElement.style.fontWeight = '500';
    }
    
    function formatTime(seconds: number): string {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `time left: ${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    }
    
    function startTimer(): void {
        if (!resendOtpBtn || !timerDisplayElement) return;
        
        resendOtpBtn.classList.add('disabled', 'opacity-25');
        resendOtpBtn.style.cursor = 'not-allowed';
        
        if (timerInterval) {
            clearInterval(timerInterval);
        }
        
        timeLeft = TOTAL_TIME;
        timerDisplayElement.textContent = formatTime(timeLeft);
        
        timerInterval = window.setInterval(() => {
            timeLeft--;
            if (timeLeft >= 0) {
                timerDisplayElement.textContent = formatTime(timeLeft);
            } else {
                if (timerInterval) {
                    clearInterval(timerInterval);
                }
                timerDisplayElement.textContent = 'Time Expired';
                resendOtpBtn.classList.remove('disabled', 'opacity-25');
                resendOtpBtn.style.cursor = 'pointer';
            }
        }, 1000);
    }
    
    if (document.querySelector('.Enter-OTP-wrapper')) {
        startTimer();
    }
    
    resendOtpBtn?.addEventListener('click', () => {
        if (resendOtpBtn.classList.contains('disabled')) {
            return;
        }
        startTimer();
    });
});