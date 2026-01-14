// logic and functions

const mongoose = require('mongoose');

const {User, Product, Order} = require('./app3Schemas');

const connectToDB = async () => {
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/myStore');
        console.log('Connected to mongoDB');
    }
    catch(err){
        console.log('Could not connect to mongoDB', err);
    }
}

const postNewUser = async (user) => {
    
}

