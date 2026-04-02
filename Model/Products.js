import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
   name: String,
   image: String,
   category: String,
   color: String,
   material: String,
   price: Number,
   description: String
})

export default  mongoose.model('products', ProductSchema)