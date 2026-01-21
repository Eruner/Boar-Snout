APP.loginSection = (function (cache, debug, xdr){

	var loginAction;

	function init(){
		cache.onClick('login-btn', login);
	}

	function onComplete(action){
		loginAction = action;
	}

	function login(){
		loginAction = loginAction || function(){};
		var loginInput = cache.get('login-name');
		if(loginInput && loginInput.value){
			var input = {user:loginInput.value};
			xdr('/login','POST',input,function(response){
				debug.showOutput(response);
				loginAction(response);
			},console.error);
		}
		else{
			debug.showOutput();
		}
	}

	return {
		init: init,
		onComplete: onComplete
	};

}(APP.cache, APP.debug, APP.xdr));