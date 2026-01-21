APP.chooseUnitsSection = (function (cache, units, unitElement){

	var allUnits,
		selectedUnits = {};

	function init(){
		allUnits = units.getAll();
	}

	function render(players){
		var parentSection = cache.get('practice-choose-units-section');
		parentSection.innerHTML = '';
		players.forEach(function(player){
			parentSection.appendChild(addSectionOfPlayerUnits(player.name));
		});
		var breakLine = document.createElement('BR');
		parentSection.appendChild(breakLine);
	}

	function addSectionOfPlayerUnits(playerName){
		var section = document.createElement('DIV');
		section.appendChild(addHeader(playerName));
		selectedUnits[playerName] = {};
		allUnits.forEach(function(unit){
			selectedUnits[playerName][unit.name] = addSelectableUnit(section, unit);
		});
		return section;
	}

	function addHeader(playerName){
		var header = document.createElement('H4'),
			title = document.createTextNode('Choose units for player: ' + playerName);
		header.appendChild(title);
		return header;
	}

	function addSelectableUnit(parentElement, unit){
		var unitItem = new unitElement(unit);
		parentElement.appendChild(unitItem.create());
		return unitItem;
	}

	function getUnits(){
		var unitsJson = {};
		Object.keys(selectedUnits).forEach(function(playerName){
			var playerUnits = selectedUnits[playerName];
			unitsJson[playerName] = convertPlayerUnitsToJson(playerUnits);
		});
		return unitsJson;
	}

	function convertPlayerUnitsToJson(playerUnits){
		var json = {};
		Object.keys(playerUnits).forEach(function(unitName){
			var selectedAmountOfUnits = playerUnits[unitName].getAmount();
			if(selectedAmountOfUnits){
				json[unitName] = selectedAmountOfUnits;
			}
		});
		return json;
	}

	return {
		init: init,
		render: render,
		getUnits: getUnits
	};

}(APP.cache, APP.units, APP.chooseUnitElement));