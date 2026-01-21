APP.maps = (function (){

	var allMaps = {};/* 'name':{} */

	function init(){
		/* load maps from server (files) */
		allMaps['Default Battlefield'] = getDefaultMap();
		var a = getDefaultMap();
		a.name = 'Other';
		allMaps['Other Battlefield'] = a;
		var b = getDefaultMap();
		b.name = 'Unknown';
		allMaps['Unknown Battlefield'] = b;
	}

	function get(name){
		return allMaps[name];
	}

	function getAll(){
		return Object.values(allMaps);
	}

	function getDefaultMap(){
		return {
			"name": "Default Battlefield",
			"x": 10,
			"y": 5,
			"players": 2,
			"tiles": [
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
				0, 0, 0, 0, 0, 0, 0, 0, 0, 0
			],
			"start tiles": {
				"0": [0, 1, 10, 11, 20, 21, 30, 31, 40, 41],
				"1": [8, 9, 18, 19, 28, 29, 38, 39, 48, 49]
			}
		};
	}

	return {
		init: init,
		get: get,
		getAll: getAll
	};

}());