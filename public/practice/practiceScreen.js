APP.practiceScreen = (function (cache, setup){

	function init(){
		cache.onClick('practice-btn', toPracticeSetup);
	}

	function toPracticeSetup(){
		cache.hide('landing-screen');
		cache.show('practice-screen');
		cache.show('practice-choose-map');
	}

	return {
		init: init
	};

}(APP.cache, APP.practiceSetup));