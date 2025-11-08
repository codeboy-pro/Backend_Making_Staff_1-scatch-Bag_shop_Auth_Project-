const express=require("express");
require("dotenv").config();
const config = require('./config/development.json');

// Set NODE_ENV if not already set
if (!process.env.NODE_ENV) {
    process.env.NODE_ENV = 'development';
}

const app=express();

const indexRouter=require('./routes/index');
const ownersRouter=require('./routes/ownersRouter');
const usersRouter=require('./routes/usersRouter');
const productsRouter=require('./routes/productsRouter');
const expressSession=require('express-session');
const flash=require('connect-flash');
const db=require("./config/mongoose-connection")
const cookieParser=require('cookie-parser');
const path=require('path');
app.use(express.json());
app.use(expressSession({
    resave:false,
    saveUninitialized:false,
    secret:process.env.EXPRESS_SESSION_SECRET,

}));
app.use(flash());


app.use(express.urlencoded({extended:true}));

app.use(cookieParser());

app.use(express.static(path.join(__dirname,'public')));

app.set("view engine","ejs");

app.use("/",indexRouter);
app.use("/owners",ownersRouter);
app.use("/users",usersRouter);
app.use("/products",productsRouter);

app.listen(3000);


