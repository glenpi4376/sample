document.addEventListener("DOMContentLoaded", function () {
    var _a;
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
        new window.Swiper(swiperElement, swiperOptions);
    });
    var countryCode = document.querySelector('.country-code');
    var dropdown = document.querySelector('.drop-down');
    var phoneNumberInput = document.querySelector('.phone-number');
    var phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button');
    var signUpText = document.querySelector('.signup-login-text');
    var OTPWrapper = document.querySelector('.Enter-OTP-wrapper');
    var mobileWrapper = document.querySelector('.mobile-wrapper');
    var countryValidation = {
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
    countryCode === null || countryCode === void 0 ? void 0 : countryCode.addEventListener("click", function () {
        dropdown === null || dropdown === void 0 ? void 0 : dropdown.classList.toggle('active');
    });
    document.addEventListener("click", function (e) {
        var target = e.target;
        if (countryCode && dropdown && !countryCode.contains(target) && !dropdown.contains(target)) {
            dropdown.classList.remove('active');
        }
    });
    document.querySelectorAll('.drop-down-value').forEach(function (item) {
        item.addEventListener('click', function (e) {
            var _a;
            var target = e.target;
            var selectedCode = ((_a = target.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || '';
            if (countryCode) {
                countryCode.textContent = selectedCode;
                countryCode.classList.add('active');
            }
            dropdown === null || dropdown === void 0 ? void 0 : dropdown.classList.remove('active');
            if (phoneNumberInput) {
                phoneNumberInput.value = '';
            }
            if (phoneNumberLoginButton) {
                phoneNumberLoginButton.disabled = true;
                phoneNumberLoginButton.classList.remove('active');
            }
        });
    });
    phoneNumberInput === null || phoneNumberInput === void 0 ? void 0 : phoneNumberInput.addEventListener('input', function () {
        var _a;
        this.value = this.value.replace(/\D/g, '');
        var currentCountryCode = ((_a = countryCode === null || countryCode === void 0 ? void 0 : countryCode.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || 'default';
        var validationRules = countryValidation[currentCountryCode] || countryValidation['default'];
        if (this.value.length > validationRules.maxLength) {
            this.value = this.value.slice(0, validationRules.maxLength);
        }
        if (phoneNumberLoginButton) {
            if (this.value.length >= validationRules.minLength) {
                phoneNumberLoginButton.disabled = false;
                phoneNumberLoginButton.classList.add('active');
            }
            else {
                phoneNumberLoginButton.disabled = true;
                phoneNumberLoginButton.classList.remove('active');
            }
        }
        this.classList.toggle('has-value', this.value.trim() !== '');
    });
    phoneNumberLoginButton === null || phoneNumberLoginButton === void 0 ? void 0 : phoneNumberLoginButton.addEventListener('click', function () {
        mobileWrapper === null || mobileWrapper === void 0 ? void 0 : mobileWrapper.classList.replace('d-flex', 'd-none');
        signUpText === null || signUpText === void 0 ? void 0 : signUpText.classList.replace('d-flex', 'd-none');
        OTPWrapper === null || OTPWrapper === void 0 ? void 0 : OTPWrapper.classList.replace('d-none', 'd-block');
        // Start timer when OTP screen is shown
        startTimer();
    });
    //Email Validation
    var emailInput = document.getElementById('email');
    var emailSendButton = document.getElementById('send');
    emailInput === null || emailInput === void 0 ? void 0 : emailInput.addEventListener('input', function () {
        // Email validation regex pattern
        var emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/;
        var isValid = emailPattern.test(this.value);
        if (emailSendButton) {
            emailSendButton.disabled = !isValid;
            if (isValid) {
                emailSendButton.classList.add('active');
            }
            else {
                emailSendButton.classList.remove('active');
            }
        }
        this.classList.toggle('is-invalid', this.value !== '' && !isValid);
        this.classList.toggle('has-value', this.value.trim() !== '');
    });
    // OTP Logic
    var inputs = document.querySelectorAll('.number-input-wrapper input');
    var otpContinueBtn = document.querySelector('.otp-continue-button');
    var otperrorMsg = document.querySelector('.otp-invalid-message');
    otpContinueBtn === null || otpContinueBtn === void 0 ? void 0 : otpContinueBtn.setAttribute("disabled", "true");
    inputs.forEach(function (input) {
        input.setAttribute('maxlength', '1');
        input.setAttribute('inputmode', 'numeric');
        input.setAttribute('autocomplete', 'one-time-code');
        input.addEventListener('input', function () {
            this.value = this.value.replace(/\D/g, '');
            this.classList.toggle('filled', this.value.length > 0);
            var nextInputId = this.dataset.next;
            var nextInput = nextInputId ? document.getElementById(nextInputId) : null;
            if (nextInput && this.value) {
                nextInput.focus();
            }
            checkOTPCompletion();
        });
        input.addEventListener('keydown', function (e) {
            if (e.key === 'Backspace' && !this.value) {
                var prevId = this.getAttribute('digit-prev');
                var prevInput = prevId ? document.getElementById(prevId) : null;
                prevInput === null || prevInput === void 0 ? void 0 : prevInput.focus();
            }
        });
        input.addEventListener('focus', function () {
            var _this = this;
            setTimeout(function () { return _this.select(); }, 0);
        });
    });
    function checkOTPCompletion() {
        var filledInputs = Array.from(inputs).filter(function (input) { return input.value.length > 0; });
        var otpValue = Array.from(inputs).map(function (input) { return input.value; }).join('');
        if (filledInputs.length === inputs.length) {
            if (otpValue === '0000') {
                otperrorMsg === null || otperrorMsg === void 0 ? void 0 : otperrorMsg.classList.remove('d-none');
                inputs.forEach(function (input) { return input.classList.add('border-danger'); });
            }
            else {
                otpContinueBtn === null || otpContinueBtn === void 0 ? void 0 : otpContinueBtn.classList.add('active');
                otpContinueBtn === null || otpContinueBtn === void 0 ? void 0 : otpContinueBtn.removeAttribute("disabled");
                otperrorMsg === null || otperrorMsg === void 0 ? void 0 : otperrorMsg.classList.add('d-none');
                inputs.forEach(function (input) { return input.classList.remove('border-danger'); });
            }
        }
        else {
            otpContinueBtn === null || otpContinueBtn === void 0 ? void 0 : otpContinueBtn.classList.remove('active');
            otpContinueBtn === null || otpContinueBtn === void 0 ? void 0 : otpContinueBtn.setAttribute("disabled", "true");
            otperrorMsg === null || otperrorMsg === void 0 ? void 0 : otperrorMsg.classList.add('d-none');
            inputs.forEach(function (input) { return input.classList.remove('border-danger'); });
        }
    }
    (_a = inputs[0]) === null || _a === void 0 ? void 0 : _a.addEventListener('paste', function (e) {
        var _a;
        e.preventDefault();
        var pastedData = ((_a = e.clipboardData) === null || _a === void 0 ? void 0 : _a.getData('text')) || '';
        if (/^\d+$/.test(pastedData)) {
            var digits_1 = pastedData.split('');
            inputs.forEach(function (input, index) {
                var _a;
                if (digits_1[index]) {
                    input.value = digits_1[index];
                    input.classList.add('filled');
                    (_a = inputs[index + 1]) === null || _a === void 0 ? void 0 : _a.focus();
                }
            });
            checkOTPCompletion();
        }
    });
    // Toggle divs functionality
    function toggleDivs() {
        var selectedValue = document.querySelector('input[name="options"]:checked').value;
        var div1 = document.getElementById('div1');
        var div2 = document.getElementById('div2');
        var phoneNumberInput = document.querySelector('.phone-number');
        var phoneNumberLoginButton = document.querySelector('.login-mobile-continue-button');
        var emailInput = document.getElementById('email');
        var emailSendButton = document.getElementById('send');
        if (selectedValue === 'showDiv1') {
            div1.classList.remove('hidden');
            div2.classList.add('hidden');
            emailInput.value = '';
            emailSendButton.disabled = true;
            emailSendButton.classList.remove('active');
        }
        else if (selectedValue === 'showDiv2') {
            div2.classList.remove('hidden');
            div1.classList.add('hidden');
            phoneNumberInput.value = '';
            phoneNumberLoginButton.disabled = true;
            phoneNumberLoginButton.classList.remove('active');
        }
    }
    document.querySelectorAll('input[name="options"]').forEach(function (radio) {
        radio.addEventListener('change', toggleDivs);
    });
    // TIMER functionality
    var resendOtpBtn = document.querySelector('.Resend-OTP');
    var otpTimerElement = document.querySelector('.OTP-timer');
    var timerDisplayElement = document.getElementById('some_div');
    var TOTAL_TIME = 20;
    var timeLeft = TOTAL_TIME;
    var timerInterval = null;
    // Make sure timer elements are visible
    if (timerDisplayElement) {
        timerDisplayElement.style.display = 'block';
        timerDisplayElement.style.fontWeight = '500';
    }
    function formatTime(seconds) {
        var minutes = Math.floor(seconds / 60);
        var remainingSeconds = seconds % 60;
        return "time left: ".concat(minutes, ":").concat(remainingSeconds < 10 ? '0' : '').concat(remainingSeconds);
    }
    function startTimer() {
        if (!resendOtpBtn || !timerDisplayElement)
            return;
        resendOtpBtn.classList.add('disabled', 'opacity-25');
        resendOtpBtn.style.cursor = 'not-allowed';
        if (timerInterval) {
            clearInterval(timerInterval);
        }
        timeLeft = TOTAL_TIME;
        timerDisplayElement.textContent = formatTime(timeLeft);
        timerInterval = window.setInterval(function () {
            timeLeft--;
            if (timeLeft >= 0) {
                timerDisplayElement.textContent = formatTime(timeLeft);
            }
            else {
                if (timerInterval) {
                    clearInterval(timerInterval);
                }
                timerDisplayElement.textContent = 'Time Expired';
                resendOtpBtn.classList.remove('disabled', 'opacity-25');
                resendOtpBtn.style.cursor = 'pointer';
            }
        }, 1000);
    }
    // Start timer if we're on the OTP page
    if (document.querySelector('.Enter-OTP-wrapper')) {
        startTimer();
    }
    resendOtpBtn === null || resendOtpBtn === void 0 ? void 0 : resendOtpBtn.addEventListener('click', function () {
        if (resendOtpBtn.classList.contains('disabled')) {
            return;
        }
        startTimer();
    });
});
