import mongoose from 'mongoose'

const CustomerSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
})

export default mongoose.model('customer', CustomerSchema)