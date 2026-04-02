import express from 'express';
import Products from '../Model/Products.js';

const router = express.Router();

// create product
router.post('/', async(req, res)=>{
    const products = new Products(req.body)
    const result = await products.save();
    res.json({result})
})

// get all products
router.get('/', async(req, res)=>{
    const products  = await Products.find();
    res.json(products)
})

//get product details by id
router.get('/:id', async(req, res)=>{
   const product = await Products.findById(req.params.id)
   res.json(product)
})



// update product
router.put('/:id', async(req, res)=>{
    const id = req.params.id;
    const products = await Products.findByIdAndUpdate(req.params.id)
    res.json({products})
})

//delete product
router.delete('/:id', async (req, res) => {
  try {
    const deletedProduct = await Products.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully", deletedProduct });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;