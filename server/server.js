var express = require('express'),
	settings = require('./settings'),
	router = require('./router'),
	port = process.env.PORT || 3000,
	app = express();
settings(app);
router(app);
app.listen(port);
console.log('App running on: http://localhost:' + port+'/');