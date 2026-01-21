APP.chooseMapSection = (function (cache, maps){

	var allMaps, 
		index,
		currentMap;

	function init(){
		allMaps = maps.getAll();
		index = 0;
		cache.onClick('select-map-prev',prev);
		cache.onClick('select-map-next',next);
		render();
	}

	function next(){
		index++;
		render();
	}

	function prev(){
		index--;
		render();
	}

	function render(){
		currentMap = allMaps[index];
		renderSelector();
		renderMap();
	}

	function renderSelector(){
		cache.get('select-map-label').innerHTML = currentMap.name;
		cache.get('select-map-prev').disabled = (index === 0);
		cache.get('select-map-next').disabled = (index === allMaps.length - 1);
	}

	function renderMap(){
		/* TODO - use img or Canvas or SVG Library */
		cache.get('preview-map-picture').value = JSON.stringify(currentMap, null, 2);
	}

	function getMap(){
		return currentMap;
	}

	return {
		init: init,
		getMap: getMap
	};

}(APP.cache, APP.maps));