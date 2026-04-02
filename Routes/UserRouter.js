import express from 'express'
import User from '../Model/User.js'

const router = express.Router();

router.post('/', async(req, res)=>{
    const user = new User(req.body)
    const result = await user.save()
    res.json(user)
})

router.get('/', async(req, res)=>{
    const users = await User.find()
    res.json(users)
})

router.put('/:id', async(req, res)=>{
    const id = req.params.id;
    const user = await User.updateOne({_id:id}, req.body)
    res.json({user})
})

router.delete('/:id', async(req, res)=>{
    const id = req.params.id;
    const user = await User.deleteOne({_id:id})
    res.json({user})
})

export default router;