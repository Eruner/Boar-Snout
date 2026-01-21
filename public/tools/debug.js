APP.debug = (function (cache){

	function showOutput(message){
		message = message || '';
		cache.get('output').value = message;
		if(message){
			cache.show('output');
		}else{
			cache.hide('output');
		}
	}

	return {
		showOutput: showOutput
	};

}(APP.cache));