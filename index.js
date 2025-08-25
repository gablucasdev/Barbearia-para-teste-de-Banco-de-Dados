//const {Person} = require("./person");
const doteenv = require('dotenv');

const conectToDatabase = require('./database/connect');

doteenv.config();

conectToDatabase();

//require("./modules/path");
//require('./modules/fs');
//require('./modules/http');

require('./modules/express');

//const person = new Person("Gabriel");

