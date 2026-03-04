
$(document).ready(function () {
  $(".quantity-stepper .btn-minus").click(function () {
    let $input = $(this).siblings("input[name='quantity']");
    let value = parseInt($input.val()) || 0;
    if (value > 0) {
      $input.val(value - 1);
    }
  });

  $(".quantity-stepper .btn-plus").click(function () {
    let $input = $(this).siblings("input[name='quantity']");
    let value = parseInt($input.val()) || 0;
    $input.val(value + 1);
  });
});