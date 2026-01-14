const mongoose = require("mongoose");

// define user schema ONCE (not inside function)
  const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        minLength: 2,
        maxLength: 255,
        required: true,
    },
    lastName: String,
    address: String,
    dateOfBirth: Date,
    email: {
        type: String,
        unique: true,
    }
  });

//   define product schema once
const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        minLength: 2,
        maxLength: 255,
    },
    description: String,
    price: {
        type: Number,
        min: 1,
    },
    stockAmount: {
        type: Number,
        min: 0,  
    }
})

const orderSchema = new mongoose.Schema({
    cancelled: {
        type: Boolean,
        default: false
    },
    orderDate: {
        type: Date
    },
    status: {
        type: String,
        enum: ['pending', 'in progress', 'completed', 'cancelled'],
        default: 'pending'
    },
    address: {
        type: String,
    },
    userName: {
        type: String,
    },
    products: {
        type: [{name: String, price: Number, quantity: Number}]
    }
})


// define the model ONCE (not inside a function)
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);


module.exports = {User, Product, Order};