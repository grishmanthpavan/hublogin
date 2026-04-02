import mongoose from "mongoose";

const ReviewsSchema = new mongoose.Schema({
  productId: {type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true},
  name: String,
  email: String,
  rating: Number,
  review: String
})

export default mongoose.model('reviews', ReviewsSchema)