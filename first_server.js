const express = require('express');//require is an import method which is used to import the dependency express module 
const app = express();
const port = 3000;

app.get('/', (req, res) => { //arrow function where req,res are parameters and it is callback function and cannot be called anywhere else as no function name
    res.send('Hello World!');//function body which sends response to client
});// app.get is a method to define a route for GET requests to the root URL ('/') where the slash represents homepage

app.get('/add_user', (req, res) => {
    res.send('Hello User!');
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});