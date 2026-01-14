const mongoose = require('mongoose');

const connectToDB = async () => {
    try{
        // you can connect to local host but also to cloud - the code stays the same:
        await mongoose.connect('mongodb://127.0.0.1:27017/myStore');
        console.log('connected to mongoDB');
    }
    catch(err){
        console.log(err.message, 'could not connect to MongoDB');
    }
}

// not realted to out connection, so we don't need async
const defineSchema = () => {
    // create mongo object
    const userSchema = new mongoose.Schema({
        firstName: String,
        lastname: String,
    })

    return userSchema;
}

const postNewUser = async () => {
    const userSchema = defineSchema();
    const User = mongoose.model('User', userSchema)
    const newUser = new User({firstName: 'Dave', lastName: 'Babaev'})
    await newUser.save(); // save into the data base
}

const main = async () => {
    await connectToDB();
    await postNewUser();
}

main();




// const getCollection = () => {
//     const User = mongoose.model('User');
//     return User;
// }


// we not using await outside, thos wrong programming: 
// await connectToDB()
