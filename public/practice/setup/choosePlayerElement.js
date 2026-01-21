APP.choosePlayerElement = function (index, _allColors, _defaultColor){

	var order = index + 1,
		name = 'Player '+order,
		allColors = _allColors,
		color = _defaultColor, 
		nameInput = document.createElement('INPUT'),
		colorInput = document.createElement('SELECT');

	function create(){
		var element = document.createElement('DIV');
		element.appendChild(addNamePrefix());
		element.appendChild(addName());
		element.appendChild(addColorPrefix());
		element.appendChild(addColorSelection());
		return element;
	}

	function addNamePrefix(){
		return document.createTextNode(order + '.Player: ');
	}

	function addName(){
		nameInput.value = name;
		nameInput.onchange = function(){updateName();};
		return nameInput;
	}

	function addColorPrefix(){
		return document.createTextNode(' starts with color: ');
	}

	function addColorSelection(){
		addOptions(colorInput, allColors, color);
		colorInput.onchange = function(){updateColor();};
		return colorInput;
	}

	function addOptions(element, values, defaultValue){
		values.forEach(function(value){
			var option = document.createElement("OPTION");
			option.text = value;
			if(value == defaultValue) option.selected = true;
			element.add(option);
		});
	}

	function updateName(){
		name = nameInput.value;
	}

	function updateColor(){
		color = colorInput.options[colorInput.selectedIndex].text;
	}

	function getName(){
		return name;
	}

	function getColor(){
		return color;
	}

	return {
		create: create,
		getName: getName,
		getColor: getColor
	};

};