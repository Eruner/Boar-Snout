APP.placementUnitCounter = function (){

	var currentValue = document.createElement('SPAN');

	function create(name, total){
		var item = document.createElement('LI'),
			prefix = document.createTextNode(name + ': '),
			zero = document.createTextNode('0'),
			suffix = document.createTextNode('/' + total);
		currentValue.appendChild(zero);
		item.appendChild(prefix);
		item.appendChild(currentValue);
		item.appendChild(suffix);
		return item;
	}

	function set(value){
		currentValue.innerHTML = value;
	}

	return {
		create: create,
		set: set
	};

};