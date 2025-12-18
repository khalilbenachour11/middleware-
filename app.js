const express = require('express');
const app = express();

const logger = function(req, res, next) {
	const { method, url } = req;
	const date = new Date().toLocaleString();
	console.log(`${date}: ${method} ${url}`);
	next();
}

app.use(logger);

app.get('/', function (req, res) {
	res.send('Hello World!');
    
});

const hostname = '127.0.0.1';
const port = process.env.PORT || 3000;

app.listen(port, hostname, () => {
	console.log(`Serveur démarré sur http://${hostname}:${port}`);
});