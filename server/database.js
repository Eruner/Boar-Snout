function database(){

	var _dbPlugin = require('mongodb'),
		client;

	function connectToDatabase(callback){
		callback = callback || function(){console.log('Connected to MobgoDB.');};
		_dbPlugin.MongoClient.connect(process.env.MONGO_URL, function(err, _client){
			if (err) {
				return console.log(err);
			}
			client = _client;
			callback();
		});
	}

	function getUser(userName, callback, errorCallback){
		callback = callback || function(){};
		errorCallback = errorCallback || function(){};
		var col = client.db('eruner-database').collection('players');
		col.find({name:userName}).toArray(function(err, items) {
			if(err){
				console.log(err);
				errorCallback();
			}else{
				if(items.length){
					callback(items[0]);
				}else{
					callback();
				}
			}
		});
	}

	function login(input, response){
		if(input && input.user && typeof input.user === 'string'){
			getUser(input.user, function(dbUser){
				var answer = {};
				answer.message = (dbUser? 'welcome '+input.user : 'Cannot find user: '+input.user);
				answer.data = dbUser;
				goodResponse(response, answer);
			},function(){
				wrongFormat(response,'You have entered a wrong name.');
			});
		}else{
			wrongFormat(response,'You have entered a wrong name.');
		}
	}

	function register(input, response){
		var errorCallback = function(){
			wrongFormat(response,'You have entered a wrong name.');
		};
		if(input && input.user && typeof input.user === 'string'){
			getUser(input.user, function(dbUser){
				var answer = {};
				if(dbUser){
					answer.message = ('Such user already exists. Please choose different name.');
					goodResponse(response, answer);
				}else{
					createUser(input.user,function(newUser){
						answer.message = ('Congratulation! You have successfully registered.');
						answer.data = newUser;
						goodResponse(response, answer);
					},errorCallback);
				}
			},errorCallback);
		}else{
			errorCallback();
		}
	}

	function createUser(userName, callback, errorCallback){
		callback = callback || function(){};
		errorCallback = errorCallback || function(){};
		var col = client.db('eruner-database').collection('players');
		var userDocument = {name:userName, games:0};
		col.insertOne(userDocument,null,function(err, result) {
			if(err){
				console.log(err);
				errorCallback();
			}else{
				console.log('Created User: '+userName);
				callback(result.ops[0]);
			}
		});
	}

	function goodResponse(response, answer){
		response.status(200).send(answer);
	}

	function wrongFormat(response, answer){
		response.status(404).send(answer);
	}

	return {
		connect: connectToDatabase,
		login: login,
		register: register
	};

}
module.exports = database;