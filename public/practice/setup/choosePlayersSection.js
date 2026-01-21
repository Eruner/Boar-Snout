APP.choosePlayersSection = (function (cache, playerElement){

	var colors = ['red', 'blue', 'green', 'yellow'],
		players = [];


	function render(numberOfPlayers){
		players = [];
		var parentSection = cache.get('select-players');
		parentSection.innerHTML = '';
		for(var i = 0; i < numberOfPlayers; i++){
			parentSection.appendChild(addSectionOfPlayerInfo(i));
		}
	}

	function addSectionOfPlayerInfo(index){
		var defaultColor = colors[index % colors.length];
		var newPlayer = new playerElement(index, colors, defaultColor);
		players.push(newPlayer);
		return newPlayer.create();
	}

	function getPlayers(){
		var playerJson = players.map(convertPlayerToJson);
		return playerJson;
	}

	function convertPlayerToJson(player){
		var json = {};
		json.name = player.getName();
		json.color = player.getColor();
		return json;
	}

	return {
		render: render,
		getPlayers: getPlayers
	};

}(APP.cache, APP.choosePlayerElement));