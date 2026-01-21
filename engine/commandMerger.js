var CommandMerger = function(Tools){

	/*
		input = array[], array[], ...
		output = array[]
	*/
	function mergeCommands(){
		try{
			var args = [].slice.call(arguments);
			Tools.shuffle(args);
			return Tools.merge(args);
		}catch(error){
			console.trace();
			console.log(error);
		}
	}

	return{
		merge : mergeCommands
	};
}(Tools);