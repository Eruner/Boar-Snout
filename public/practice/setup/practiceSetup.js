APP.practiceSetup = (function (cache, chooseMap, choosePlayers, chooseUnits, choosePlacements){

	var data = {
		selectedMap: {},
		selectedPlayers: [],
		selectedUnits: {},
		selectedPlacements: {}
	};

	function init(){
		cache.onClick('practice-back-from-map', toLandingScreen);
		cache.onClick('practice-confirm-map', showPlayers);
		cache.onClick('practice-back-from-players', showMap);
		cache.onClick('practice-confirm-players', showUnits);
		cache.onClick('practice-back-from-units', showPlayers);
		cache.onClick('practice-confirm-units', showPlacements);
		cache.onClick('practice-back-from-placements', showUnits);
		cache.onClick('practice-confirm-placements', toPlayScreen);
	}

	function toLandingScreen(){
		cache.hide('practice-screen');
		cache.show('landing-screen');
	}

	function showMap(){
		cache.hide('practice-choose-players');
		cache.show('practice-choose-map');
	}

	function showPlayers(){
		cache.hide('practice-choose-map');
		cache.hide('practice-choose-units');
		cache.show('practice-choose-players');
		data.selectedMap = chooseMap.getMap();
		choosePlayers.render(data.selectedMap.players);
	}

	function showUnits(){
		cache.hide('practice-choose-players');
		cache.hide('practice-choose-placements');
		cache.show('practice-choose-units');
		data.selectedPlayers = choosePlayers.getPlayers();
		chooseUnits.render(data.selectedPlayers);
	}

	function showPlacements(){
		cache.hide('practice-choose-units');
		cache.show('practice-choose-placements');
		data.selectedUnits = chooseUnits.getUnits();
		choosePlacements.render(data.selectedMap, data.selectedPlayers, data.selectedUnits);
	}

	function toPlayScreen(){
		cache.hide('practice-choose-placements');
		cache.show('practice-play');
		data.selectedPlacements = choosePlacements.getPlacements();
		/* TODO - play screen . render */
		console.log(data);
	}

	return {
		init: init
	};

}(APP.cache, APP.chooseMapSection, APP.choosePlayersSection, APP.chooseUnitsSection, APP.choosePlacementsSection));