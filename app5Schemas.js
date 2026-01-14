const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        minLength: 2,
        maxLength: 255,
        required: true
    },
    lastName:{
        type: String,
        minLength: 2,
        maxLength: 255,
        required: true
    },
    address: String,
    // birthDay: new Date().toISOString(), <- wrong
    birthDay: Date,
    email: String,
});

const productSchema = new mongoose.Schema({
    productName: {
        type: String,
        minLength: 2,
        maxLength: 255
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
});

const orderSchema = new mongoose.Schema({
    orderDate: {
        type: Date,
        // default: new Date.now <- wrong (new)
        default: Date.now,
    },
    status: {
        type: String,
        enum: ['pending', 'in process', 'complete', 'cancelled'],
        default: 'pending'
    },
    cancelled: {
        type: Boolean,
        default: false,
    },
    userName: String,
    product:[{
        productName: String,
        quantity: Number,
        price: Number,
    }]
})

const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);

module.exports = {User, Product, Order};