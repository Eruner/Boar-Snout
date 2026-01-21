APP.chooseUnitElement = function (unit){

	var name = unit.name,
		amount = 0,
		max = unit.max,
		minusElement = document.createElement('BUTTON'),
		numberElement = document.createElement('SPAN'),
		plusElement = document.createElement('BUTTON');

	function create(){
		var element = document.createElement('DIV');
		element.appendChild(addName());
		element.appendChild(addNumber());
		return element;
	}

	function addName(){
		var label = document.createElement('SPAN');
		var node = document.createTextNode(name);
		label.appendChild(node);
		return label;
	}

	function addNumber(){
		var container = document.createElement('DIV'),
			minusNode = document.createTextNode('-'),
			numberNode = document.createTextNode(0),
			plusNode = document.createTextNode('+');
		minusElement.appendChild(minusNode);
		minusElement.onclick = function(){remove();};
		numberElement.appendChild(numberNode);
		plusElement.appendChild(plusNode);
		plusElement.onclick = function(){add();};
		container.appendChild(minusElement);
		container.appendChild(numberElement);
		container.appendChild(plusElement);
		return container;
	}

	function remove(){
		amount = Math.max(amount - 1, 0);
		updateNumber();
	}

	function add(){
		amount = Math.min(amount + 1, max);
		updateNumber();
	}

	function updateNumber(){
		numberElement.innerHTML = amount;
		minusElement.disabled = (amount === 0);
		plusElement.disabled = (amount === max);
	}

	function getAmount(){
		return amount;
	}

	return {
		create: create,
		getAmount: getAmount
	};

};