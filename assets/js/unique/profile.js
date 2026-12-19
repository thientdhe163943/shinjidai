$(function () {
    function adjust() {
        var h = $(window).height(); //ウィンドウの高さ
        var h1 = $('#js-mainv').height(); //他要素の高さ
        $('#js-profile').css('height', h - h1); //可変部分の高さを適用
    }

    adjust();

    $(window).on('resize', function () {
        adjust();
    })
});