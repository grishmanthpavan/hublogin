import express from 'express'
import Orders from '../Model/Orders.js'

const router = express.Router();

router.post('/', async(req, res)=>{
    const order = new Orders(req.body)
    const result = await order.save()
    res.json({result})
})

router.get('/', async(req, res)=>{
    const orders = await Orders.find()
    res.json(orders)
})





export default router;