// Schemas and models

const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        minLength: 2,
        maxLength: 255,
        required: true
    },
    lastName: String,
    address: String,
    dateOfBirth: Date,
    email: {
        type: String,
        unique: true,
    }
});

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
        min: 0, // stock can be 0, but not negative
    }
});

const orderSchema = new mongoose.Schema({
    cancelled: {
        type: Boolean,
        default: false
    },
    orderDate: {
        type: Date,
        default: Date.now 
        // if you don't provide date, is automatically uses current time
    },
    status: {
        type: String,
        enum: ['pending', 'in progress', 'completed' ,'cancelled'],
        default: 'pending',
    },
    address: String,
    userName: String,
    products: [{
        name: String, 
        price: Number,
        quantity: Number
    }]
});

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('User', orderSchema);

module.exports = {User, Product, Order};
