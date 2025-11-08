const mongoose=require('mongoose');
const config=require("./development.json");

const dbgr=require('debug')("development:mongoose");

mongoose.connect(`${config.MONGODB_URI}/scatch`)
.then(function(){
  dbgr("connected");
  console.log("MongoDB connected successfully");
})
.catch(function(err){
    dbgr(err);
    console.error("MongoDB connection error:", err);
});

module.exports=mongoose.connection;



