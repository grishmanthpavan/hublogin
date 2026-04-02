import express from 'express'
import Customer from '../Model/Customer.js'

const router = express.Router();

router.post('/', async(req, res)=>{
    const customer = new Customer(req.body)
    const result = await customer.save()
    res.json({result})
})

router.get('/', async(req, res)=>{
    const customers = await Customer.find()
    res.json(customers)
})

router.put('/:id', async(req, res)=>{
    const id = req.params.id
    const customer = await Customer.updateOne({_id: id}, req.body)
    res.json(customer)
})
router.delete('/:id', async(req, res)=>{
    const id = req.params.id
    const customer = await Customer.deleteOne({_id: id})
    res.json(customer)
})

export default router;