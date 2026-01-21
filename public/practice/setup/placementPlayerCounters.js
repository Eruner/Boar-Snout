APP.placementPlayerCounters = function (){

	var makeUnitCounter = APP.placementUnitCounter;
	var counters = {};

	function create(units){
		var ul = document.createElement('UL');
		Object.keys(units).forEach(function(unitName){
			var unitRow = makeUnitCounter();
			ul.appendChild(unitRow.create(unitName, units[unitName]));
			counters[unitName] = unitRow;
		});
		return ul;
	}

	function set(unitName, amount){
		counters[unitName].set(amount);
	}

	return {
		create: create,
		set: set
	};

};