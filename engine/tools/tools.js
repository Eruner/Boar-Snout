var Tools = function(){

	function createArray(max){
		try{
			var order = [];
			for(var i = 0, i < max; i++){
				order.push(i);
			}
			return order;
		}catch(error){
			console.trace();
			console.log(error);
			return [];
		}
	}

	function shuffle(array) {
		try{
			var max = array.length, tmp, index;
			while (max) {
				index = Math.floor(Math.random() * max--);
				tmp = array[max];
				array[max] = array[index];
				array[index] = tmp;
			}
		}catch(error){
			console.trace();
			console.log(error);
		}
	}

	function merge(){
		try{
			if(!arguments.length){
				return [];
			}
			if(arguments.length === 1){
				return arguments[0];
			}
			var args = [].slice.call(arguments);
			var numOfArrays = args.length;
			var index = 0;
			var merged = [];
			while(numOfArrays){
				if(args[index].length){
					merged.push(args[index].splice(0,1));
					index = (index + 1) % numOfArrays;
				}else{
					args.splice(index,1);
					numOfArrays--;
					index = index % numOfArrays;
				}
			}
			return merged;
		}catch(error){
			console.trace();
			console.log(error);
		}
	}

	return{
		createArray: createArray,
		shuffle : shuffle,
		merge: merge
	};
}