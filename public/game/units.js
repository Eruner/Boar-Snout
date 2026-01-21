APP.units = (function (){

	var allUnits = {};/* 'name':{} */

	function init(){
		/* load maps from server (files) */
		allUnits['Warrior'] = getDefaultUnit();
		var a = getDefaultUnit();
		a.name = 'Soldier';
		allUnits['Soldier'] = a;
		var b = getDefaultUnit();
		b.name = 'Knight';
		allUnits['Knight'] = b;
	}

	function get(name){
		return allUnits[name];
	}

	function getAll(){
		return Object.values(allUnits);
	}

	function getDefaultUnit(){
		return {
			"name": "Warrior",
			"hp": 10,
			"attack": 2,
			"defense": 0,
			"max": 10,
			"moves": "move, fortify",
			"formations": ["wall", "wedge", "circle"]
		};
	}

	return {
		init: init,
		get: get,
		getAll: getAll
	};

}());