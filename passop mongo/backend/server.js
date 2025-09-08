const express = require('express')
const dotenv = require('dotenv')
// or as an es module:
// import { MongoClient } from 'mongodb'
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors')

dotenv.config()

// console.log(process.env.MONGO_URI) // remove this after you've confirmed it is working



// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Use connect method to connect to the server
client.connect();

// Database Name
const dbName = 'passop';

const app = express()

const port = 3000

app.use(bodyparser.json())
app.use(cors())


//Get all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  res.json(findResult)
})

//Save a password 
app.post('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password);
  res.send({success: true,result:findResult})
})

//Delete a password by id
app.delete('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password);
  res.send({success: true,result:findResult})
})



app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
