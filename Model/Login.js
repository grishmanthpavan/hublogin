import mongoose from 'mongoose'

const LoginSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
})

export default mongoose.model('login', LoginSchema)