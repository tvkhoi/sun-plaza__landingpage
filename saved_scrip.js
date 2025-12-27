jQuery(document).ready(function ($) {
    const $slider = $('.full-section3__left__slider');
    const $track = $slider.find('.inner-full-section3__left__slider');
    let $items = $track.find('.full-section3__left__slider__item');

    const $btnNext = $slider.find('.full-section3__left__slider__next');
    const $btnPrev = $slider.find('.full-section3__left__slider__prev');

    // ===== CLONE =====
    const $firstClone = $items.first().clone();
    const $lastClone = $items.last().clone();

    $track.append($firstClone);
    $track.prepend($lastClone);

    $items = $track.find('.full-section3__left__slider__item');

    let index = 1;
    const total = $items.length;
    let autoTimer;
    let isAnimating = false;

    // vị trí ban đầu
    $track.css({
        transform: 'translateX(-100%)',
        transition: 'none'
    });

    // ===== MOVE =====
    function moveSlide() {
        if (isAnimating) return;
        isAnimating = true;
        $track.css({
            transition: 'transform 0.6s ease',
            transform: `translateX(-${index * 100}%)`
        });
    }

    // ===== AUTO =====
    function startAuto() {
        autoTimer = setInterval(() => {
            index++;
            moveSlide();
        }, 3000);
    }

    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    // ===== BUTTON =====
    $btnNext.on('click', function () {
        if (isAnimating) return;
        index++;
        moveSlide();
        resetAuto();
    });

    $btnPrev.on('click', function () {
        if (isAnimating) return;
        index--;
        moveSlide();
        resetAuto();
    });

    $track.on('transitionend', function (e) {
        if (e.originalEvent.propertyName !== 'transform') return;

        // đang ở clone cuối nhảy về item 1
        if (index === total - 1) {
            $track.css('transition', 'none');
            index = 1;
            $track.css('transform', 'translateX(-100%)');
        }

        // đang ở clone đầu nhảy về item cuối thật
        if (index === 0) {
            $track.css('transition', 'none');
            index = total - 2;
            $track.css('transform', `translateX(-${index * 100}%)`);
        }
        isAnimating = false;
    });

    startAuto();
});