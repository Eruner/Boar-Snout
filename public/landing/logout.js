APP.logoutSection = (function (cache, debug){
	
	var logoutAction;

	function init(){
		cache.onClick('logout-btn', logout);
	}

	function onComplete(action){
		logoutAction = action;
	}

	function logout(){
		logoutAction = logoutAction || function(){};
		logoutAction();
		debug.showOutput('You have been logged out. See you next time.');
	}

	return {
		init: init,
		onComplete: onComplete
	};

}(APP.cache, APP.debug));