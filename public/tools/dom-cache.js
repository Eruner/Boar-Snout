APP.cache = (function (d, w){

	var DOM = {};

	function init(){
		var allElements = d.querySelectorAll("div,button,input,textarea,pre");
		allElements.forEach(function(element){
			if(element.id) {
				DOM[element.id] = element;
			}
		});
	}

	function get(id){
		var element = DOM[id] || d.getElementById(id);
		if(!element){
			console.error('There is no HTML Element with Id: '+id);
		}
		return element;
	}

	function addEvent(el, e, callback, capture){
		if (!!w.addEventListener) {
			el.addEventListener(e, callback, !!capture);
		} else {
			el.attachEvent('on' + e, callback);
		}
	}

	function onClick(id, callback){
		addEvent(DOM[id], 'click', callback);
	}

	function show(id){
		var element = get(id);
		if(element && element.removeAttribute){
			element.removeAttribute('hidden');
		}else{
			console.error('Cannot show (non-existing) HTML element with Id:'+id);
		}
	}

	function hide(id){
		var element = get(id);
		if(element && element.setAttribute){
			element.setAttribute('hidden',true);
		}else{
			console.error('Cannot hide (non-existing) HTML element with Id:'+id);
		}
	}

	return {
		init: init,
		get: get,
		addEvent: addEvent,
		onClick: onClick,
		show: show,
		hide: hide
	};

}(document, window));