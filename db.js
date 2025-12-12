// const dotenv = require("dotenv");
// dotenv.config();
// const { MongoClient } = require("mongodb");

// const PORT = process.env.PORT || 3001; //added, not a default setting

// const client = new MongoClient(process.env.CONNECTIONSTRING);

// async function start() {
//   await client.connect();
//   module.exports = client;
//   const app = require("./app");
//   //app.listen(process.env.PORT)//this was default. Using code below instead

//   //added, not default code, so on saving changes we can see the port being set in terminal
//   app.listen(PORT, () => {
//     console.log(`✅ API listening on port ${PORT} (pid ${process.pid})`);
//   });
// }

// start();

// backend-api/db.js
const { MongoClient } = require("mongodb");

const uri = process.env.CONNECTIONSTRING; // dotenv is loaded in app.js
const client = new MongoClient(uri);

let connected = false;

// Connect once and cache the connection
async function connect() {
  if (connected) return client;
  await client.connect();
  connected = true;
  return client;
}

// Export a .db() function to match your model usage:
// require('../db').db().collection('users')
function db() {
  // Using the default DB from your Atlas URI: /ReactCourse
  return client.db();
}

module.exports = { connect, db, client };
