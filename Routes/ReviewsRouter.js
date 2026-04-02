import express from "express"
import Reviews from "../Model/Reviews.js"

const router = express.Router();

router.post('/', async(req, res)=>{
    const reviews = new Reviews({
        productId: req.body.productId,
        name: req.body.name,
        email: req.body.email,
        number: req.body.number,
        rating: req.body.rating,
        review: req.body.review
    })
    const result = await reviews.save();
    res.json({result})
})

router.get('/:id', async(req, res)=>{
    const reviews = await Reviews.find({productId: req.params.id})
    res.json(reviews) 
})
router.get('/', async(req, res)=>{
    const reviews = await Reviews.find()
    res.json(reviews)
})
router.delete('/:id', async(req, res)=>{
 
    const review = await Reviews.findByIdAndDelete(req.params.id)
    res.json(review)
})


export default router;