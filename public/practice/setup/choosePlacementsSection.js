APP.choosePlacementsSection = (function (cache, makeUnitCounters, placementGroup){

	var selectedPlacements = {},
		choosenMap,
		players,
		units,
		selectedUnitType = 'Warrior';

/*
			startTiles = choosenMap['start tiles'],
			playerColors = players.map(function(player){
				return player.color;
			});
*/


	function render(_choosenMap, _players, _units){
		choosenMap = _choosenMap;
		players = _players;
		units = _units;
		/*
			player table
				player name
				player units
					unit name: placed / max
			generate table
			if tile belongs to player
				put border style
				put input box
				add to placementGroup of player

		*/
		var parentSection = cache.get('practice-choose-placements-section');
		parentSection.innerHTML = '';
		players.forEach(function(player){
			parentSection.appendChild(addPlayerInfoSection(player));
		});
		makePlacementGroups();
		parentSection.appendChild(addMapSection());
	}

	function addPlayerInfoSection(player){
		var section = document.createElement('DIV'),
			playerName = player.name, 
			playerUnits =  units[playerName];
		selectedPlacements[playerName] = {};
		section.appendChild(addNameTitle(playerName));
		var unitCounters = makeUnitCounters();
		selectedPlacements[playerName].counters = unitCounters;
		section.appendChild(unitCounters.create(playerUnits));
		return section;
	}


	function addNameTitle(name){
		return document.createTextNode('Player: ' + name);
	}

	function addMapSection(){
		var section = document.createElement('DIV'),
			table = document.createElement('TABLE'),
			columns = choosenMap.x,
			rows = choosenMap.y;
		for(var i = 0; i < rows; i++){
			table.appendChild(makeTableRow(columns, i));
		}
		section.appendChild(table);
		return section;
	}

	function makePlacementGroups(){
		players.forEach(function(player){
			var playerName = player.name, 
				playerUnits =  units[playerName],
				unitsTotal = countUnits(playerUnits);
			selectedPlacements[player.name].boxes = placementGroup(unitsTotal);
		});
	}

	function countUnits(playerUnits){
		var total = 0;
		Object.values(playerUnits).forEach(function(count){
			total += count;
		});
		return total;
	}

	function makeTableRow(columns, currentRow){
		var row = document.createElement('TR');
		for(var i = 0; i < columns; i++){
			row.appendChild(makeTableCell(i, currentRow));
		}
		return row;
	}

	function makeTableCell(currentColumn, currentRow){
		var cell = document.createElement('TD'),
			columns = choosenMap.x,
			index = currentRow*columns + currentColumn,
			player = findPlayerByTileIndex(index);
		if(player){
			cell.classList.add('cell-'+player.color);
			var box = document.createElement('INPUT');
			box.type = 'checkbox';
			cell.appendChild(box);
			registerCheckbox(player.name, box);
			/*selectedPlacements[player.name].boxes.addCheckbox(box, function(usedAmount){
				console.log('makeTableCell - received usedAmount = '+usedAmount);
			});*/
		}
		cell.classList.add('cell');
		return cell;
	}

	function registerCheckbox(playerName, box){
		selectedPlacements[playerName].boxes.addCheckbox(box, function(usedAmount){
			updatePlayerCount(playerName, usedAmount);
		});
	}

	function updatePlayerCount(playerName, count){
		// HERE IS BUG - Im passing Player name instead of Unit name
		//selectedPlacements[playerName].counters.set(playerName, count);
		selectedPlacements[playerName].counters.set(selectedUnitType, count);
		// TODO - need to cache 'Selected type of unit'
	}

	function findPlayerByTileIndex(index){
		var startTiles = Object.values(choosenMap['start tiles']);
		for(var i = 0, j = startTiles.length; i < j; i++){
			if(startTiles[i].indexOf(index) > -1){
				return players[i];
			}
		}
	}

	function getPlacements(){
		return selectedPlacements;
	}

	return {
		render: render,
		getPlacements: getPlacements
	};

}(APP.cache, APP.placementPlayerCounters, APP.placementGroup));