import express from 'express'
import Login from '../Model/Login.js';

const router = express.Router();

router.post('/', async(req, res)=>{
    const login = new Login (req.body)
    const result = await login.save()
    res.json({result})
})

router.get('/', async(req, res)=>{
    const logins = await Login.find()
    res.json(logins)
})

router.put('/:id', async(req, res)=>{
    const id = req.params.id
    const login = await Login.updateOne({_id: id}, req.body)
    res.json(login)
})
router.delete('/:id', async(req, res)=>{
    const id = req.params.id
    const login = await Login.deleteOne({_id: id})
    res.json(login)
})

export default router;