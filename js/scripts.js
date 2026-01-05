//Youtube API
var scriptUrl = 'https:\/\/www.youtube.com\/s\/player\/6074d4a4\/www-widgetapi.vflset\/www-widgetapi.js'; window['yt_embedsEnableIframeApiSendFullEmbedUrl'] = true; window['yt_embedsEnableAutoplayAndVisibilitySignals'] = true; window['yt_embedsEnableIframeApiVideoIdValidation'] = true; try { var ttPolicy = window.trustedTypes.createPolicy("youtube-widget-api", { createScriptURL: function (x) { return x } }); scriptUrl = ttPolicy.createScriptURL(scriptUrl) } catch (e) { } var YT; if (!window["YT"]) YT = { loading: 0, loaded: 0 }; var YTConfig; if (!window["YTConfig"]) YTConfig = { "host": "https://www.youtube.com" };
if (!YT.loading) {
    YT.loading = 1; (function () {
        var l = []; YT.ready = function (f) { if (YT.loaded) f(); else l.push(f) }; window.onYTReady = function () { YT.loaded = 1; var i = 0; for (; i < l.length; i++)try { l[i]() } catch (e) { } }; YT.setConfig = function (c) { var k; for (k in c) if (c.hasOwnProperty(k)) YTConfig[k] = c[k] }; var a = document.createElement("script"); a.type = "text/javascript"; a.id = "www-widgetapi-script"; a.src = scriptUrl; a.async = true; var c = document.currentScript; if (c) {
            var n = c.nonce || c.getAttribute("nonce"); if (n) a.setAttribute("nonce",
                n)
        } var b = document.getElementsByTagName("script")[0]; b.parentNode.insertBefore(a, b)
    })()
};


document.addEventListener('DOMContentLoaded', () => {

    // VideoPlayer START
    const videoSection = document.querySelector('.video');
    const videoPlayer = document.querySelector('.video-player');
    const videoProgressInputs = document.querySelectorAll('.video-player__controls input');
    const video = document.querySelector('.video-player__screen');

    const videoBtnPlayCenter = document.querySelector('.video-player__play-btn');
    const videoBtnPlay = document.querySelector('.video-player__play-pause');

    const videoBtnsPlay = document.querySelectorAll('.play-btn');

    const videoProgressInput = document.querySelector('.video-player__controls-input-time');
    const videoBtnVolume = document.querySelector('.video-player__volume');
    const videoProgressVolume = document.querySelector('.video-player__controls-input-volume');
    const videoBtnFullscreen = document.querySelector('.video-player__fullscreen');
    const videoText = document.querySelector('.video__text');

    //Play & pause video
    function toggleVideo() {
        videoBtnPlay.classList.toggle('pause')
        videoBtnPlay.classList.contains('pause') ? video.pause() : video.play();
        videoBtnPlayCenter.classList.toggle('display-none');
        stopAllVideos();
    }

    function setSliderGradient(slider, value) {
        slider.style.background = `
        linear-gradient(to right, #710707 0%, #710707 ${value}%, #C4C4C4 ${value}%, white 100%)
    `;
    }

    // Update Progress
    function updateProgress() {
        const value = (video.currentTime / video.duration) * 100;
        videoProgressInput.value = value;
        setSliderGradient(videoProgressInput, value);
        if (value > 99.9) {
            videoBtnPlay.classList.add('pause');
            videoBtnPlayCenter.classList.remove('display-none');
        }
    }

    function setVideoProgress() {
        video.currentTime = (Number(videoProgressInput.value) * video.duration / 100);
    }

    //volume
    function changeVolume(e) {
        const isTouch = e.type.startsWith('touch');
        const clientX = isTouch ? e.touches[0].clientX : e.clientX;
        const rect = videoProgressVolume.getBoundingClientRect();
        let volume = (clientX - rect.left) / rect.width;

        if (volume < 0.04) {
            volume = 0;
            videoBtnVolume.classList.add('mute');
        } else videoBtnVolume.classList.remove('mute');

        if (volume > 0.95) volume = 1;

        video.volume = volume;
    }

    let prevVideoVolume = null;
    let prevRangeVolume = null;

    function handleVolumeButton() {
        let videoVolume = 0;
        let setRangeVolume = 0

        if (video.volume > 0.02) {
            prevVideoVolume = video.volume;
            prevRangeVolume = videoProgressVolume.value;
            videoBtnVolume.classList.add('mute');

        } else {
            videoBtnVolume.classList.remove('mute');
            videoVolume = prevVideoVolume;
            setRangeVolume = prevRangeVolume;
        }
        video.volume = videoVolume;
        videoProgressVolume.value = setRangeVolume;
        setSliderGradient(videoProgressVolume, setRangeVolume)
    }

    videoProgressVolume.addEventListener('click', changeVolume);

    videoProgressVolume.addEventListener('touchstart', (e) => {
        changeVolume(e);
        document.addEventListener('touchmove', changeVolume);
    }, { passive: true });

    videoBtnVolume.addEventListener('click', handleVolumeButton);


    //fullscreen 

    function openFullscreen(elem) {
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) { /* Safari */
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) { /* IE11 */
            elem.msRequestFullscreen();
        }
    }

    function closeFullscreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { /* Safari */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { /* IE11 */
            document.msExitFullscreen();
        }
        videoBtnFullscreen.classList.remove('fullscreen-exit')
    }

    let fullscreen = false;

    function handleFullscreenButton() {
        if (!fullscreen) {
            openFullscreen(videoPlayer)
        } else {
            closeFullscreen();
        }
        fullscreen = !fullscreen;
        if (fullscreen) {
            videoBtnFullscreen.classList.add('fullscreen-exit');
            document.querySelector('.video-player__screen').classList.toggle('fullscreen');
        }
        if (!fullscreen) {
            videoBtnFullscreen.classList.remove('fullscreen-exit');
            document.querySelector('.video-player__screen').classList.toggle('fullscreen');
        }
    }

    //change video speed

    function showVideoText() {
        videoText.style.display = 'inline-block'
        videoText.innerText = `${video.playbackRate}x`

    }
    function closeVideoText(e) {
        if (e.key === "Shift") {
            setTimeout(() => {
                videoText.style.display = 'none'
            }, 300);
        }

    }
    function speedUp(e) {
        if (e.shiftKey && e.key === '>' || e.shiftKey && e.key === 'Ю') {
            e.preventDefault();
            if (video.playbackRate >= 0.25 && video.playbackRate < 2) {
                video.playbackRate = video.playbackRate + 0.25;
                showVideoText()
            }
        }
    }
    function speedDown(e) {
        if (e.shiftKey && e.key === '<' || e.shiftKey && e.key === 'Б') {
            e.preventDefault();

            if (video.playbackRate <= 2 && video.playbackRate >= 0.5) {
                video.playbackRate = video.playbackRate - 0.25;
                showVideoText()
            }
            videoText.innerText = `${video.playbackRate}x`
        }
    }
    function handleSpaceButton(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            toggleVideo();
        }
    }
    function handleMuteButton(e) {
        if (e.key === 'm' ||
            e.key === 'M' ||
            e.key === 'ь' ||
            e.key === 'Ь') {
            handleVolumeButton();
        }
    }

    function fullScreenButton(e) {
        if (e.key === "F" ||
            e.key === "f" ||
            e.key === "а" ||
            e.key === "А") {
            handleFullscreenButton();
        }
    }

    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Video section is visible: add listeners
                document.addEventListener('keydown', fullScreenButton);
                document.addEventListener('keydown', handleSpaceButton);
            } else {
                // Video section is hidden: remove listeners
                document.removeEventListener('keydown', fullScreenButton);
                document.removeEventListener('keydown', handleSpaceButton);
                stopAllVideos();
                videoBtnPlay.classList.add('pause')
                video.pause()
                videoBtnPlayCenter.classList.remove('display-none');
            }
        });
    };

    // Create the observer
    const observer = new IntersectionObserver(observerCallback, {
        threshold: 0.2, // Trigger when 20% of the section is visible
    });

    // Start observing
    observer.observe(videoSection);


    // Event Listeneres

    videoBtnsPlay.forEach(btn => {
        btn.addEventListener('click', toggleVideo)
    })

    videoProgressInputs.forEach(input => {
        input.addEventListener('input', function () {
            setSliderGradient(this, this.value)
        })
    })

    video.addEventListener('timeupdate', updateProgress)

    videoProgressInput.addEventListener('change', setVideoProgress);

    let wasPlaying = false;

    videoProgressInput.addEventListener('mousedown', () => {
        wasPlaying = !video.paused;
        video.pause();

    });

    videoProgressInput.addEventListener('mouseup', () => {
        if (wasPlaying) {
            video.play();
        }
    });

    videoProgressInput.addEventListener('click', function (e) {
        const rect = this.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        video.currentTime = percent * video.duration;
    });


    videoProgressInput.addEventListener('mousedown', function (e) {
        const rect = this.getBoundingClientRect();
        const offsetX = e.clientX - rect.left;
        const totalWidth = rect.width;
        const percent = offsetX / totalWidth;

        // Update video and slider
        const newTime = percent * video.duration;
        video.currentTime = newTime;
    });

    videoProgressVolume.addEventListener('click', changeVolume);

    videoProgressVolume.addEventListener('touchstart', (e) => {
        changeVolume(e);
        document.addEventListener('touchmove', changeVolume);
    }, { passive: true });

    videoBtnVolume.addEventListener('click', handleVolumeButton);

    videoBtnFullscreen.addEventListener('click', handleFullscreenButton)

    document.addEventListener('keydown', speedUp);
    document.addEventListener('keydown', speedDown);
    document.addEventListener('keyup', closeVideoText);
    document.addEventListener('keydown', handleSpaceButton);
    document.addEventListener('keydown', handleMuteButton);
    document.addEventListener('keydown', fullScreenButton);



    //Video slider 

    const swiperVideoCarousel = new Swiper('.swiper-video-carousel', {
        slidesPerView: 3,
        loop: false,
        speed: 700,
        spaceBetween: 42,
        initialSlide: 0,

        pagination: {
            el: '.swiper-video-carousel .swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.video__carousel-controls-right-btn',
            prevEl: '.video__carousel-controls-left-btn'
        }
    });

    function stopAllVideos() {
        players.forEach(player => {
            if (player && typeof player.pauseVideo === 'function') {
                player.pauseVideo();
            }
        });
    }
    //video
    function handleMainVideo(index) {
        if (!video.paused) {
            toggleVideo()
        }

        const videoSlideIndex = index;
        video.setAttribute('poster', `assets/video/poster${videoSlideIndex}.jpg`);
        video.setAttribute('src', `assets/video/video${videoSlideIndex}.mp4`);


        video.addEventListener('loadedmetadata', () => {
            videoProgressInput.value = 0;
            setSliderGradient(videoProgressInput, 0);
        }, { once: true });

    }

    swiperVideoCarousel.on('slideChangeTransitionStart', () => {
        stopAllVideos();
        handleMainVideo(swiperVideoCarousel.realIndex)

    });



    // VideoPlayer STOP


    //Mobile menu START
    const body = document.querySelector('body');
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const welcomeInfo = document.querySelector('.welcome__info');
    const mobileLinks = document.querySelectorAll('.mobile__list-item')

    function handleToggleElements(elements) {
        elements.forEach(element => {
            element.classList.toggle('active');
        })
    }

    function handleMobileMenu() {
        document.addEventListener('click', e => {
            const target = e.target;
            if (!target.closest('.mobile-menu')
                && !target.closest('.burger')
                && mobileMenu.classList.contains('active')) {
                handleToggleElements([mobileMenu, welcomeInfo, burger, body]);
            }
            if (target.closest('.mobile__list-item')) {
                handleToggleElements([mobileMenu, welcomeInfo, burger, body]);
            }
            if (target.closest('.burger')) {
                handleToggleElements([mobileMenu, welcomeInfo, burger, body]);
            }
        })
    }

    handleMobileMenu();

    //Mobile menu STOP

    //Slider welcome START

    const swiperWelcome = new Swiper('.swiper-welcome', {
        loop: true,
        spaceBetween: 10,
        speed: 600,

        navigation: {
            nextEl: '.swiper-welcome .carousel__arrow-right',
            prevEl: '.swiper-welcome .carousel__arrow-left'
        },
        pagination: {
            el: '.swiper-welcome .swiper-pagination',
            clickable: true,
        }

    });

    function updateCounter(swiper) {
        const currentSlide = swiper.realIndex + 1;
        const totalSlides = swiper.slides.length;
        document.querySelector('.carousel__controls-numbers').innerHTML = `
        <span class="carousel__controls-numbers-item carousel__controls-numbers-item-current">
        0${currentSlide}
        </span> 
        <span class="carousel__controls-numbers-item">|</span>
        <span class="carousel__controls-numbers-item">
        0${totalSlides}
        </span>`;
    }

    swiperWelcome.on("slideChange afterInit slidesLengthChange", () => { updateCounter(swiperWelcome) });

    swiperWelcome.init();
    updateCounter(swiperWelcome);


    //Slider welcome STOP


    //Slider Before After START

    const explorerRight = document.querySelector('.explore-right');

    const slider = document.querySelector('.explore__slider');

    slider.addEventListener('input', (e) => {
        explorerRight.style.setProperty('--position', `${e.target.value}%`)
    })

    //Slider Before After STOP



    //Gallery START

    let lastScrollY = window.scrollY;
    let scrollingUp = false;

    // Detect scroll direction
    window.addEventListener('scroll', () => {
        scrollingUp = window.scrollY < lastScrollY;

        lastScrollY = window.scrollY;
    });

    // Animate each image individually
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        root: null,
        threshold: 0.1,
    });

    const images = document.querySelectorAll('.animate');
    images.forEach(img => imageObserver.observe(img));

    // Observe gallery exit when scrolling UP only
    const gallery = document.querySelector('.gallery');

    const galleryObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting && scrollingUp) {
                // User scrolled up and left the gallery — reset
                images.forEach(img => img.classList.remove('active'));
            }
        });
    }, {
        root: null,
        threshold: 0,
    });

    galleryObserver.observe(gallery);


    //Gallery STOP

    //Tickets START
    const amountsWrapper = document.querySelector('.tickets__amount-tickets');
    const inputBasic = document.querySelector('.tickets__amount-basic');
    const inputSenior = document.querySelector('.tickets__amount-senior');
    const total = document.querySelector('.tickets__total-sum');

    const ticketTypeElem = document.querySelector('.tickets__type-wrapper');
    const modalTotalSum = document.querySelector('.modal__form-tickets-total-sum');

    const ticketTypeModal = document.querySelector('.modal__form-select-ticket')
    const ticketQuantityBasic = document.querySelector('.modal__form-type-quantity-basic')
    const ticketQuantitySenior = document.querySelector('.modal__form-type-quantity-senior')

    const modalTicketTextBasic = document.querySelector('.modal__form-type-text-basic');
    const modalTicketTextSenior = document.querySelector('.modal__form-type-text-senior');
    const modalTicketTotalBasic = document.querySelector('.modal__form-type-total-basic');
    const modalTicketTotalSenior = document.querySelector('.modal__form-type-total-senior');
    const modalTicketTime = document.querySelector('.modal__form-select-time');
    const timeTicketTimeText = document.querySelector('.modal__form-info-time');
    const inputDate = document.querySelector('.input-date');
    const modalTicketDate = document.querySelector('.modal__form-info-day');
    const modalTicket = document.querySelector('.modal__form-info-name');
    const modalTicketPriceBasic = document.querySelector('.modal__form-type-label-price-basic');
    const modalTicketPriceSenior = document.querySelector('.modal__form-type-label-price-senior');



    let amount = {};
    let priceBasicTicket = null;

    let ticketType = localStorage.getItem('ticketType') || 'permanent';
    let tickedDate = localStorage.getItem('tickedDate') || getData();
    timeTicketTimeText.innerText = localStorage.getItem('timeTicket') || '16 : 30';
    amount.basic = Number(localStorage.getItem('basic')) ?? 1;
    amount.senior = Number(localStorage.getItem('senior')) ?? 1;

    // Set input values to reflect loaded data
    inputBasic.value = amount.basic;
    inputSenior.value = amount.senior;
    ticketQuantityBasic.innerText = amount.basic;
    ticketQuantitySenior.innerText = amount.senior;
    modalTicket.innerText = localStorage.getItem('ticketTypeExhibition') || 'Temporary exhibition';
    if (ticketType === 'permanent') {
        document.querySelector('#permanent').checked = true;
        priceBasicTicket = 20;

    }
    if (ticketType === 'temporary') {
        document.querySelector('#temporary').checked = true;
        priceBasicTicket = 25;
    }
    if (ticketType === 'combined') {
        document.querySelector('#combined').checked = true;
        priceBasicTicket = 40;
    }
    modalTicketTextBasic.innerText = `Basic (${priceBasicTicket} €)`;
    modalTicketTextSenior.innerText = `Senior (${priceBasicTicket / 2} €)`;
    modalTicketTotalBasic.innerText = amount.basic * priceBasicTicket + '€';
    modalTicketTotalSenior.innerText = amount.senior * priceBasicTicket / 2 + '€';

    modalTicketPriceBasic.innerText = priceBasicTicket + '€';
    modalTicketPriceSenior.innerText = priceBasicTicket / 2 + '€';



    totalSum(ticketType, amount);


    function totalSum(ticketType, amount,) {
        let priceTicket;
        if (ticketType === 'permanent') {
            priceTicket = 20;
        }
        if (ticketType === 'temporary') {
            priceTicket = 25;
        }
        if (ticketType === 'combined') {
            priceTicket = 40;
        }


        const ticketTypeBasic = priceTicket;
        const ticketTypeSenior = ticketTypeBasic / 2;

        const { basic, senior } = amount;

        const res = (ticketTypeBasic * basic) + (ticketTypeSenior * senior);

        modalTotalSum.innerText = res + ' €';
        ticketTypeModal.value = ticketType;

        modalTicketTotalBasic.innerText = amount.basic * ticketTypeBasic + '€';
        modalTicketTotalSenior.innerText = amount.senior * ticketTypeBasic / 2 + '€';

        localStorage.setItem('basic', amount.basic);
        localStorage.setItem('senior', amount.senior);
        localStorage.setItem('ticketType', ticketType);


        return total.innerText = res
    }

    modalTicketTime.addEventListener('change', (e) => {
        const value = e.target.value;
        timeTicketTimeText.innerText = value;
        localStorage.setItem('timeTicket', value);
    })

    function handleSelect(e) {
        let priceBasic = null;
        const target = e.target;
        if (target.closest('#permanent')) {
            ticketType = 'permanent';
            priceBasic = 20;
        }
        if (target.closest('#temporary')) {
            ticketType = 'temporary';
            priceBasic = 25;
        }
        if (target.closest('#combined')) {
            ticketType = 'combined';
            priceBasic = 40;
        }
        modalTicketTextBasic.innerText = `Basic (${priceBasic} €)`;
        modalTicketTextSenior.innerText = `Senior (${priceBasic / 2} €)`;

        modalTicketPriceBasic.innerText = `${priceBasic} €`;
        modalTicketPriceSenior.innerText = `${priceBasic / 2} €`;


        let ticketTypeText = ticketType.charAt(0).toUpperCase() + ticketType.slice(1);
        modalTicket.innerText = `${ticketTypeText} exhibition`;
        localStorage.setItem('ticketTypeExhibition', `${ticketTypeText} exhibition`);


        totalSum(ticketType, amount)
    }

    ticketTypeElem.addEventListener('change', handleSelect)

    ticketTypeModal.addEventListener('change', () => {
        // let ticketType = null;
        let priceBasic = null;
        if (ticketTypeModal.value === 'permanent') {
            ticketType = 'permanent';
            priceBasic = 20;
        }
        if (ticketTypeModal.value === 'temporary') {
            ticketType = 'temporary';
            priceBasic = 25;
        }
        if (ticketTypeModal.value === 'combined') {
            ticketType = 'combined';
            priceBasic = 40;
        }
        let ticketTypeText = ticketType.charAt(0).toUpperCase() + ticketType.slice(1);
        modalTicket.innerText = `${ticketTypeText} exhibition`;

        modalTicketTextBasic.innerText = `Basic (${priceBasic} €)`;
        modalTicketTextSenior.innerText = `Senior (${priceBasic / 2} €)`;

        modalTicketPriceBasic.innerText = `${priceBasic} €`;
        modalTicketPriceSenior.innerText = `${priceBasic / 2} €`;
        localStorage.setItem('ticketTypeExhibition', `${ticketTypeText} exhibition`);

        totalSum(ticketType, amount)
        checkedType(ticketType);
    })

    function checkedType(ticketType) {
        document.querySelectorAll('.tickets__type-input').forEach(elem => {
            if (elem.id === ticketType) {
                elem.checked = true
            }
        })
    }


    function handleinputs(e, firstInput, secondInput) {
        const target = e.target;
        if (target.closest('.tickets__amount-plus-basic')) {
            firstInput.value = Number(firstInput.value) + 1;
        }
        if (target.closest('.tickets__amount-minus-basic')) {
            firstInput.value = Number(firstInput.value) - 1 < 1 ? 0 : Number(firstInput.value) - 1;
        }

        if (target.closest('.tickets__amount-plus-senior')) {
            secondInput.value = Number(secondInput.value) + 1;
        }

        if (target.closest('.tickets__amount-minus-senior')) {
            secondInput.value = Number(secondInput.value) - 1 < 1 ? 0 : Number(secondInput.value) - 1;
        }

        modalInputBasic.value = inputBasic.value;
        modalInputSenior.value = inputSenior.value;
        ticketQuantityBasic.innerText = inputBasic.value;
        ticketQuantitySenior.innerText = inputSenior.value;

        amount = {
            basic: inputBasic.value,
            senior: inputSenior.value,
        }


        totalSum(ticketType, amount)
    }

    amountsWrapper.addEventListener('click', (e) => { handleinputs(e, inputBasic, inputSenior) })
    inputSenior.addEventListener('input', (e) => { handleinputs(e, inputBasic, inputSenior) })
    inputBasic.addEventListener('input', (e) => { handleinputs(e, inputBasic, inputSenior) })


    // inputBasic.addEventListener('input', handleinputs)
    // inputSenior.addEventListener('input', handleinputs)
    // amountsWrapper.addEventListener('click', handleinputs)


    //Tickets STOP

    //Modal START 
    const overlay = document.querySelector('.overlay');
    const modal = document.querySelector('.modal');
    const ticketsBtn = document.querySelector('.tickets__button');
    const closeModalBtn = document.querySelector('.modal__cross');

    const inputDateLabel = document.querySelector('.form__input-date-label');
    const modalForm = document.querySelector('.modal__form');



    const modalBasicWrapper = document.querySelector('.modal__form-basic-wrapper');
    const modalSeniorWrapper = document.querySelector('.modal__form-senior-wrapper');
    const modalInputBasic = document.querySelector('.modal__form-amount-input-basic');
    const modalInputSenior = document.querySelector('.modal__form-amount-input-senior');




    modalBasicWrapper.addEventListener('click', (e) => { handleFormInputs(e, modalInputBasic) })
    modalSeniorWrapper.addEventListener('click', (e) => { handleFormInputs(e, modalInputSenior) })


    modalInputBasic.value = Number(localStorage.getItem('basic')) || 1;
    modalInputSenior.value = Number(localStorage.getItem('senior')) || 1;



    function handleFormInputs(e, input) {
        const target = e.target;
        if (target.closest('.modal__form-amount-plus')) {
            input.value = Number(input.value) + 1;
        }
        if (target.closest('.modal__form-amount-minus')) {
            input.value = Number(input.value) - 1 < 1 ? 0 : Number(input.value) - 1;
        }
        amount = {
            basic: modalInputBasic.value,
            senior: modalInputSenior.value,
        }
        inputBasic.value = amount.basic;
        inputSenior.value = amount.senior;
        ticketQuantityBasic.innerText = amount.basic;
        ticketQuantitySenior.innerText = amount.senior;

        totalSum(ticketType, amount)
    }

    function showModal() {


        overlay.classList.add('active');
        modal.classList.add('active');
        document.addEventListener('keydown', handleKeyDown);
        body.classList.add('active');
    }

    function closeModal(e) {


        const target = e.target;
        if (target === closeModalBtn ||
            target === overlay
        ) {
            overlay.classList.remove('active');
            modal.classList.remove('active');
            body.classList.remove('active');
            document.removeEventListener('keydown', handleKeyDown)
        }
    }

    function handleKeyDown(e) {
        if (e.key === 'Escape') {
            overlay.classList.remove('active')
            modal.classList.remove('active');
            body.classList.remove('active');
        }
    }

    ticketsBtn.addEventListener('click', showModal);
    closeModalBtn.addEventListener('click', closeModal)
    overlay.addEventListener('click', closeModal);


    inputDate.addEventListener('change', () => {
        if (inputDate.value) {
            inputDateLabel.style.display = 'none';
            inputDate.classList.add('hide-picker');
            localStorage.setItem('tickedDate', getData());
        }
    })

    function getData() {
        const date = new Date(inputDate.value);
        const options = {
            weekday: 'long',
            month: 'long',
            day: 'numeric'
        };
        const formattedDate = date.toLocaleDateString('en-US', options);
        modalTicketDate.innerText = formattedDate;
        return formattedDate;
    };

    function disablePastDates() {
        const input = document.querySelector('.input-date');

        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');

        const minDate = `${year}-${month}-${day}`;
        input.setAttribute('min', minDate);
    }

    document.querySelector('.input-date').addEventListener('change', function () {
        const selectedDate = new Date(this.value);
        const today = new Date();

        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            alert("You can't select a past date.");
            this.value = '2025-08-14';

        }
    });


    disablePastDates();

    modalForm.addEventListener('submit', (e) => {
        e.preventDefault();
    })

    //validation inputs

    const modalInputName = document.querySelector('.modal__form-input-name');
    const modalInputEmail = document.querySelector('.modal__form-input-email');
    const modalInputPhone = document.querySelector('.modal__form-input-phone');

    function handleInputName() {
        const cleanedValue = this.value.replace(/[^a-zA-Zа-яА-ЯёЁ\s]/g, "");
        if (this.value.length < 3) {
            this.nextElementSibling.nextElementSibling.innerText = 'You have to type at least three symbols'
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid')
            this.classList.add('invalid')
        }

        if (this.value.length > 2) {
            this.classList.remove('invalid')
            this.nextElementSibling.nextElementSibling.innerText = '';
        }

        if (cleanedValue !== this.value) {
            this.classList.add('invalid')
            this.nextElementSibling.nextElementSibling.innerText = 'You have to type only latin and cyrillic symbols'
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid')
            this.value = cleanedValue;
            setTimeout(() => {
                this.classList.remove('invalid')
                this.nextElementSibling.nextElementSibling.innerText = '';
            }, 2000)
        }

        if (this.value.length > 15) {
            this.classList.add('invalid')
            this.value = this.value.slice(0, 15);
            this.nextElementSibling.nextElementSibling.innerText = 'You can type max only  15 symbols'
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid')
            setTimeout(() => {
                this.classList.remove('invalid')
                this.nextElementSibling.nextElementSibling.innerText = '';
            }, 2000)
        }
    }

    function handleInputEmail() {
        const emailRegex = /^[a-zA-Z0-9_-]{3,15}@[a-zA-Z0-9-]{4,}\.[a-zA-Z]{2,}$/;
        if (this.value.length < 3) {
            this.nextElementSibling.nextElementSibling.innerText = 'You have to type at least three symbols';
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid');
            this.classList.add('invalid');
        }

        if (!emailRegex.test(this.value)) {
            this.nextElementSibling.nextElementSibling.innerText = 'Please type correct an email';
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid');
            this.classList.add('invalid');
        } else {
            this.nextElementSibling.nextElementSibling.classList.remove('active', 'invalid');
            this.classList.remove('invalid');

        }
    }

    function handleInputPhone() {
        const cleanedValue = this.value.replace(/\D/g, ""); // removes all non-digits

        if (this.value.length < 10 && cleanedValue === this.value) {
            this.nextElementSibling.nextElementSibling.classList.remove('active', 'invalid');
            this.classList.remove('invalid');
        }

        if (cleanedValue !== this.value) {
            this.classList.add('invalid')
            this.nextElementSibling.nextElementSibling.innerText = 'Please type correct phone number (only numbers)';
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid');
            this.value = cleanedValue;
            setTimeout(() => {
                this.classList.remove('invalid')
                this.nextElementSibling.nextElementSibling.innerText = '';
            }, 2000)
        }
        if (this.value.length > 10) {
            const cleanedValue = this.value.replace(/\D/g, "").slice(0, 10);
            this.classList.add('invalid')
            this.nextElementSibling.nextElementSibling.innerText = 'Phone number is limit to ten digits';
            this.nextElementSibling.nextElementSibling.classList.add('active', 'invalid');
            this.value = cleanedValue;
            setTimeout(() => {
                this.classList.remove('invalid')
                this.nextElementSibling.nextElementSibling.innerText = '';
            }, 2000)
        }
    }
    modalInputName.addEventListener('input', handleInputName)
    modalInputEmail.addEventListener('input', handleInputEmail)
    modalInputPhone.addEventListener('input', handleInputPhone)
    //Modal STOP

    let map = L.map('map', { zoomControl: false, attributionControl: false }).setView([48.86091, 2.3364], 17);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    })
    L.tileLayer.provider('Stadia.AlidadeSmooth').addTo(map);

    L.control.zoom({
        position: 'topright'
    }).addTo(map);

    const customIcon = L.icon({
        iconUrl: 'assets/img/icon-map.svg',
        iconSize: [50, 50],
    })

    let marker = L.marker([48.86091, 2.3364], { icon: customIcon }).addTo(map);
    let marker2 = L.marker([48.8602, 2.3333], { icon: customIcon }).addTo(map);
    let marker3 = L.marker([48.8607, 2.3397], { icon: customIcon }).addTo(map);
    let marker4 = L.marker([48.8619, 2.3330], { icon: customIcon }).addTo(map);
    let marker5 = L.marker([48.8625, 2.3365], { icon: customIcon }).addTo(map);
})

const up = document.querySelector('.arrow-up');

function showUp() {
    if (window.scrollY > 800) {
        up.classList.add('show-up');
    } else {
        up.classList.remove('show-up');
    }
}
window.addEventListener('scroll', showUp);

// Called by YouTube API 
let players = [];
let currentPlaying = null;

function onYouTubeIframeAPIReady() {
    const iframes = document.querySelectorAll('.youtube-player');
    iframes.forEach((iframe) => {
        const player = new YT.Player(iframe, {
            events: {
                'onStateChange': (event) => {

                    if (event.data === YT.PlayerState.PLAYING) {

                        if (currentPlaying && currentPlaying !== player) {
                            currentPlaying.pauseVideo();
                        }
                        currentPlaying = player;
                    }
                }
            }
        });

        players.push(player);
    });
}