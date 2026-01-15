const mongoose = require('mongoose');
const {User, Product, Order} = require('./app5Schemas');


// connect to the database
const connectToDB = async () => {
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/myStore')
    }
    catch(err){
        console.log('error message:', err);
    }
}

const postNewUser = async (userData) => {
    try{
        const newUser = new User(userData);
        await newUser.save()
        console.log('User Saved:', newUser.userName);
    }
    catch(err){
        console.log('Error saving user:', err.message);
    }
}

const postNewProduct = async (productData) => {
    try{
        const newProduct = new Product(productData);
        await newProduct.save();
        console.log('Product Saved:', newProduct.productName);
    }
    catch(err){
        console.log(err.message);
    }
}

const postNewOrder = async (orderData) => {
    try{
        const newOrder = new Order(orderData)
        await newOrder.save()
        console.log('Order Saved:', newOrder.status);
    }
    catch(err){
        console.log(err.message);
        
    }
}

const getAllUsers = async () => {
    try{
        const users = await User.find();
        console.log(users);
    }
    catch(err){
        console.log(err.message);
    }
}

const getAllProducts = async () => {
    try{
        const products = await Product.find();
        console.log(products);
    }
    catch(err){
        console.log(err.message);
    }
}

const getAllOrders = async () => {
    try{
        const orders = await Order.find();
        console.log(JSON.stringify(orders, null, 2));
    }
    catch(err){
        console.log(err.message);
    }
}

const getOneUser = async (id) => {
    try{
        const oneUser = await User.findById(id);
        console.log(oneUser);
    }
    catch(err){
        console.log(err.message);
    }
}

const updateOneUser = async (id, updateData) => {
    try{
        const userUpdated = await User.findByIdAndUpdate(id, updateData)
        console.log(userUpdated);
           
    }
    catch(err){
        console.log(err.message);
    }
}

const deleteManyUsers = async (usersDelete) => {
    try{
        await User.deleteMany(usersDelete)
    }
    catch(err){
        console.log(err.message);
    }
}

const deleteManyOrders = async (orderDelete) => {
    try{
        await Order.deleteMany(orderDelete)
    }
    catch(err){
        console.log(err.message);
    }
}

const deleteManyProducts = async (productDelete) => {
    try{
        await Product.deleteMany(productDelete)
    }
    catch(err){
        console.log(err.message);
    }
}

const runApp = async () => {
    await connectToDB();

    const users = [
        {
            userName: 'Natali',
            lastName: 'Levi',
            address: 'Tel Aviv',
            email: 'nati@gmail.com'
        },
        {
            userName: 'Yona',
            lastName: 'Hayona',
            address: 'Tel Aviv',
            email: 'yona@gmail.com'
        },
        {
            userName: 'Sisra',
            lastName: 'Cohen',
            address: 'Tel Aviv',
            email: 'sisra@gmail.com'
        }
    ];

    // for(const user of users){
    //     await postNewUser(user)
    // }


    const products = [
        {
            productName: 'Laptop',
            description: 'Gaming laptop',
            price: 599,
            stockAmount: 20
        },
        {
            productName: 'Phone',
            description: 'iphone',
            price: 1800,
            stockAmount: 15
        },
        {
            productName: 'Car',
            description: 'Yundai',
            price: 40000,
            stockAmount: 10
        },
    ];

    // for(const product of products){
    //     await postNewProduct(product)
    // }

    const orders = [
        {
            userName: 'Dave',
            product: [{
                productName: 'Laptop',
                quantity: 1,
                price: 599
            }]
        },
        {
            userName: 'Yona',
            product: [{
                productName: 'Car',
                quantity: 1,
                price: 50000
            }]
        },
    ];
    
    // for(const order of orders){
    //     await postNewOrder(order)
    // }

    // await getAllProducts();
    // await getAllOrders();
    
    // await getOneUser('69690f96f6ccd1dfeb3bcdfc');
    // await updateOneUser('69690fd4bbad8f83448662bf', {userName: 'NewSisra', lastName: 'NewCohen'})
    // await getOneUser('69690fd4bbad8f83448662bf');
    
    // await deleteManyUsers({userName: 'NewSisra'});
    // await deleteManyUsers({firstName: 'Avi'});
    // await deleteManyOrders({status: "pending"})
    // await deleteManyProducts({productName: 'Car'});


    // await getAllUsers();
    // await getAllOrders();
    await getAllProducts();
};


runApp();