let FUNC = {};



/*---------------------------------------------------------------------
	getDevice (デバイス判定の取得)

	デバイスの切り替え時にリロードする場合
	changeFlg:
		0 = 切り替え時リロード無し
		1 = sp <-> tab pc 切り替え時リロード
		2 = sp <-> tab <-> pc 切り替え時リロード
---------------------------------------------------------------------*/
FUNC.getDevice = function (changeFlg) {
	if (typeof changeFlg === 'undefined') changeFlg = 0;

	const $hideTab = $('.hide-tab[data-device]').eq(0);
	const $hidePc = $('.hide-pc[data-device]').eq(0);
	let deviceBefore = ''; //画面サイズ変更前のデバイス情報
	let deviceAfter = ''; //画面サイズ変更後のデバイス情報

	function refresh() {
		// デバイスサイズの設定
		if ($hidePc.is(':hidden')) {
			deviceAfter = 'pc';

		} else if ($hideTab.is(':hidden')) {
			deviceAfter = 'tab';

		} else {
			deviceAfter = 'sp';

		}

		// デバイスサイズ切り替え時の処理
		if (deviceBefore == '') {
			//初回：設定のみ
			SETTING.DEVICE = deviceAfter;
			deviceBefore = deviceAfter;

		} else if (deviceAfter != deviceBefore) {
			//デバイス設定更新
			SETTING.DEVICE = deviceAfter;

			//切り替え処理
			if (changeFlg != 0 && (deviceAfter == 'sp' || deviceBefore == 'sp')) {
				//changeFlg 1 = sp <-> tab pc 切り替え時リロード
				location.reload();

			} else if (changeFlg == 2) {
				//changeFlg 2 = sp <-> tab <-> pc 切り替え時リロード
				location.reload();

			} else {
				FUNC.layoutReset();
			}

			// 画面サイズ変更前のデバイス情報更新
			deviceBefore = deviceAfter;
		}
	}

	$(window).on(
		'resize',
		$.throttle(150, function () {
			refresh();
		})
	);


	refresh();
};


//レイアウト初期化
FUNC.layoutReset = function () {
};


/*---------------------------------------------------------------------
	bodyFixed (スクロール禁止設定)

	isFixed:
		true = スクロール禁止
		false = スクロール禁止の解除
---------------------------------------------------------------------*/
FUNC.bodyFixed = function (isFixed) {
	if (typeof isFixed === 'undefined') isFixed = true;

	if (isFixed) {
		if (SETTING.isbodyFixed == false) {
			SETTING.bodyFixedY = $(window).scrollTop();

			$('#l-wrap').css({
				position: 'fixed',
				width: '100%',
				top: -1 * SETTING.bodyFixedY
			});

			SETTING.isbodyFixed = true;
		}
	} else {
		$('#l-wrap').attr({ style: '' });
		$('html, body').prop({ scrollTop: SETTING.bodyFixedY });

		SETTING.isbodyFixed = false;

	}
};


/*---------------------------------------------------------------------
	headerMenu
---------------------------------------------------------------------*/
FUNC.headerMenu = function () {
	const $menuToggle = $('[data-menutoggle]');
	const $headerMenu = $('.header-menu');
	/*---------------------------------------------------------------------
		SP バーガーメニュ
		- menuOpen
		- menuClose
	---------------------------------------------------------------------*/
	function menuOpen() {
		$headerMenu.fadeIn(300);
		SETTING.$body.addClass('menu-open');
	}
	function menuClose() {
		$headerMenu.fadeOut(300);
		SETTING.$body.removeClass('menu-open');
	}

	// SP バーガーメニュー
	$menuToggle.on('click', function (e) {
		$this = $(this);

		if (SETTING.$body.hasClass('menu-open')) {
			FUNC.bodyFixed(false);
			menuClose();
		} else {
			FUNC.bodyFixed(true);
			menuOpen();
		}
	});
};


/*---------------------------------------------------------------------
	viewHeightFixed
---------------------------------------------------------------------*/
FUNC.viewHeightFixed = function () {
	$(window).on('load resize', function () {
		let vh = window.innerHeight * 0.01;
		// カスタム変数--vhの値をドキュメントのルートに設定
		document.documentElement.style.setProperty('--vh', vh + 'px');
		console.log("load");
	});
};

/*---------------------------------------------------------------------
	accordion（アコーディオン）
---------------------------------------------------------------------*/
FUNC.accordion = function () {
	$('[data-accordion] [aria-controls]').each(function () {
		const $this = $(this);

		$this.on('click', function (e) {
			const $this = $(this);
			if (
				$this.closest('[data-accordion]').data('accordion') == "" ||
				($this.closest('[data-accordion]').data('accordion').match(/sp/) && SETTING.DEVICE == 'sp') ||
				($this.closest('[data-accordion]').data('accordion').match(/tab/) && SETTING.DEVICE == 'tab') ||
				($this.closest('[data-accordion]').data('accordion').match(/pc/) && SETTING.DEVICE == 'pc')

			) {
				e.preventDefault();

				const $this = $(this);
				const $parent = $this.closest('[data-accordion]');
				const $target = $parent.find('[aria-hidden]');

				if ($parent.hasClass(SETTING.ACTIVE)) {
					$target.stop().slideUp();
					$parent.removeClass(SETTING.ACTIVE);

					$this.attr('aria-expanded', false);
					$target.attr('aria-hidden', true);
					if ($this.attr('accordion-fixed') == "true") {
						FUNC.bodyFixed(false);
					}

				} else {
					$parent.addClass(SETTING.ACTIVE);
					$target.stop().slideDown();
					$this.attr('aria-expanded', true);
					$target.attr('aria-hidden', false);
					if ($this.attr('accordion-fixed') == "true") {
						FUNC.bodyFixed(true);
					}
				}
			}
		});

	});
};