APP.registerSection = (function (cache, debug, xdr){

	var registerAction;

	function init(){
		cache.onClick('register-btn', register);
	}

	function onComplete(action){
		registerAction = action;
	}

	function register(){
		registerAction = registerAction || function(){};
		var registerInput = cache.get('register-name');
		if(registerInput && registerInput.value){
			var input = {user:registerInput.value};
			xdr('/register','POST',input,function(response){
				debug.showOutput(response);
				registerAction(response);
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