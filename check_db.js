const mongoose = require('mongoose');

async function checkDb() {
  await mongoose.connect("mongodb+srv://Anish_17:Anish%407979@codingadd.yh2rjlc.mongodb.net/CoderArmy");
  const db = mongoose.connection.db;
  
  const collections = await db.listCollections().toArray();
  console.log("Collections:", collections.map(c => c.name));
  
  if (collections.some(c => c.name === 'users')) {
    const indexes = await db.collection('users').indexes();
    console.log("Users Indexes:", JSON.stringify(indexes, null, 2));
    
    const sample = await db.collection('users').findOne({});
    console.log("Sample User:", sample);
  }
  
  mongoose.disconnect();
}

checkDb();
