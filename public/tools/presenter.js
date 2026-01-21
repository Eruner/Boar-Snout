APP.presenter = function (){

	var value,
		listeners = [];

	function get(){
		return value;
	}

	function set(newValue){
		value = newValue;
		notify();
	}

	function notify(){
		listeners.forEach(function(callback){
			callback(value);
		});
	}

	function onChange(callback){
		if(typeof callback == 'function'){
			listeners.push(callback);
		}
	}

	return {
		get: get,
		set: set,
		onChange: onChange
	};

};