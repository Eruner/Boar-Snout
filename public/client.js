(function(app){

	function init(){
		var modulestToInit = [
			'cache','player',
			'loginSection','registerSection','logoutSection','playerSession',
			'maps','chooseMapSection',
			'units','chooseUnitsSection',
			'practiceSetup','practiceScreen'];
		modulestToInit.forEach(function(moduleName){
			app[moduleName].init();
		});
		app.debug.showOutput();
	}

	if(navigator.userAgent.match(/(iPhone|iPod|iPad|Android|BlackBerry|IEMobile)/)) {
		document.addEventListener("deviceready", init, false);
	}else{
		init();
	}

})(APP);