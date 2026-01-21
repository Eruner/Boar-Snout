APP.player = (function (){

	var info;

	function init(){
		/* TODO - Use client's localstorage */
	}

	function set(rawJSON){
		/* TODO - Use client's localstorage */
		try{
			info = JSON.parse(rawJSON).data;
		}catch(e){
			info = undefined;
		}
	}

	return {
		init: init,
		set: set
	};

}());