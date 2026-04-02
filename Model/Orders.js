import mongoose from 'mongoose'

const OrdersSchema = new mongoose.Schema({
    productId: {type: mongoose.Schema.Types.ObjectId, ref:"Product", required: true},
    name: String,
    email: String,
    mobile: Number,
    street: String,
    State: String,
    pincode : Number,
    status: String
})

export default mongoose.model('orders', OrdersSchema)