APP.playerSession = (function (player, cache, login, register, logout){

	function init(){
		login.onComplete(validate);
		register.onComplete(showPlayer);
		logout.onComplete(hidePlayer);
	}

	function validate(info){
		var infoJson = JSON.parse(info);
		if(infoJson.data && infoJson.data.name){
			showPlayer(info);
		}else{
			player.set(info);
		}
	}

	function showPlayer(info){
		player.set(info);
		cache.hide('login-section');
		cache.hide('register-section');
		cache.show('menu-section');
	}

	function hidePlayer(){
		player.set();
		cache.show('login-section');
		cache.show('register-section');
		cache.hide('menu-section');
	}

	return {
		init: init
	};

}(APP.player, APP.cache, APP.loginSection, APP.registerSection, APP.logoutSection));