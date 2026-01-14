const mongoose = require("mongoose");
const {User, Product, Order} = require("./mongoSchemas");

// connect to database - understood:
const connectToDb = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/myStore");
    console.log("Connected to MongoDB");
  } 
  catch (error) {
    console.error("Could not connect to MongoDB", error);
  }
};

// now just use the model  
const postNewUser = async (user) => {
  try{
    const newUser = new User(user);
    await newUser.save();
    console.log('User Saved: ', user.firstName);
  }
  catch(err){
    console.log(err.message);
  }
};

const printAllUsers = async () => {
  try{
    const users = await User.find(); //get all users from database
    console.log('All Users');
    console.log(users);
  }
  catch(err){
    console.log("error fetching users:", err.message);
  }
};

// connecting to the real database
// execute pontNewUser function with real data, real strings.
const main = async () => {
  await connectToDb();
  await postNewUser({ 
    firstName: "Avi", 
    lastName: "Cohen", 
    address:'tel aviv',
});

  await printAllUsers();
};

main();