function router(app){
	
	var path = require('path'),
		database = require('./database'),
		mongo = database();

	mongo.connect();

	app.get('/',function(request, response){
		response.sendFile(path.join(__dirname + 'public/index.html'));
	});

	app.get('/yeah',function(request, response){
		response.status(200).send('Yearght!');
	});

	app.post('/login', function(request, response){
		mongo.login(request.body,response);
	});

	app.post('/register', function(request, response){
		mongo.register(request.body,response);
	});

	app.get('*', function(request, response){
	 	response.status(404).send('what???');
	});

}
module.exports = router;