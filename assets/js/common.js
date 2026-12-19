$(function () {

  /*
    init
  */
  FUNC.getDevice(1);
  FUNC.headerMenu();
  FUNC.viewHeightFixed();
  FUNC.accordion();
});

$(function () {
  $('.js-modal-open').on('click', function () {
    $('.js-modal').fadeIn();
    return false;
  });
  $('.js-modal-close').on('click', function () {
    $('.js-modal').fadeOut();
    return false;
  });
});


// selectと同じようにonchangeでラベルを変えたいときはJSを用いる
$('.js-select').on('change', function () {

  var $this = $(this)
  var $option = $this.find('option:selected');
  $('.js-select-label').text($option.text());

  // onchange後にフォーカスしてるのが嫌な場合
  $this.blur();

});