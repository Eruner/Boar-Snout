APP.placementGroup = function (maxUnits){

	var checkboxes = [],
		max = maxUnits;

	function addCheckbox(element, callback){
		element.onchange = function(){
			var numberOfChoosen = countChecked();
			validate(numberOfChoosen);
			callback(numberOfChoosen);
		};
		checkboxes.push(element);
	}

	function countChecked(){
		return checkboxes.filter(function(box){
			return box.checked;
		}).length;
	}

	function validate(numberOfChoosen){
		if(numberOfChoosen < max){
			enableAll();
		}else{
			disableAll();
		}
	}

	function disableAll(){
		checkboxes.filter(function(box){
			return !box.checked;
		})
		.forEach(function(box){
			box.setAttribute('disabled', true);
		});
	}

	function enableAll(){
		checkboxes.forEach(function(box){
			box.removeAttribute('disabled');
		});
	}

	function getPlacements(){
		return checkboxes.map(function(box){
			return box.checked;
		});
	}

	return {
		addCheckbox: addCheckbox,
		getPlacements: getPlacements
	};

};