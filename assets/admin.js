jQuery(function ($) {
	var $wrap = $('#cartcoch-conditions');
	var next = $wrap.children().length + 100;

	function syncAction() {
		var act = $('#cartcoch-action').val();
		$('.cartcoch-act').hide();
		$('.cartcoch-act-' + act).show();
		// Only the visible target select is submitted.
		$('select[data-act]').prop('disabled', true);
		$('select[data-act="' + act + '"]').prop('disabled', false);
		// Shipping rules cannot use the chosen shipping method.
		$('.cartcoch-type option[value="shipping_method"]').prop('disabled', act === 'hide_shipping');
	}

	function syncRow($row) {
		var type = $row.find('.cartcoch-type').val();
		var kind = $row.find('.cartcoch-type option:selected').data('kind');
		$row.find('.cartcoch-val').each(function () {
			var on = $(this).data('type') === type;
			$(this).toggle(on).find('select,input').prop('disabled', !on);
		});
		var $op = $row.find('.cartcoch-op');
		$op.find('option').each(function () {
			var ok = $(this).data('kind') === kind;
			$(this).prop('disabled', !ok).toggle(ok);
		});
		if ($op.find('option:selected').data('kind') !== kind) {
			$op.find('option').filter(function () { return $(this).data('kind') === kind; }).first().prop('selected', true);
		}
	}

	$('#cartcoch-action').on('change', syncAction);
	$wrap.on('change', '.cartcoch-type', function () { syncRow($(this).closest('.cartcoch-cond')); });
	$wrap.on('click', '.cartcoch-remove', function () { $(this).closest('.cartcoch-cond').remove(); });
	$('#cartcoch-add-condition').on('click', function () {
		var html = $('#cartcoch-row-template').html().replace(/__i__/g, next++);
		var $row = $(html).appendTo($wrap);
		syncRow($row);
		syncAction();
		$(document.body).trigger('wc-enhanced-select-init');
	});
	$wrap.children().each(function () { syncRow($(this)); });
	syncAction();

	// Coupon codes: allow comma separated input, one value per code.
	$('#cartcoch-form').on('submit', function () {
		$('.cartcoch-coupon:not(:disabled)').each(function () {
			var $in = $(this), codes = $in.val().split(',');
			var base = $in.attr('name');
			codes.forEach(function (c) {
				c = $.trim(c);
				if (c) { $('<input type="hidden">').attr('name', base).val(c).insertAfter($in); }
			});
			$in.prop('disabled', true);
		});
	});
});
