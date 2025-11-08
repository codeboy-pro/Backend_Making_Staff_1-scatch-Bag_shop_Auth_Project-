const express=require("express");
const router=express.Router();
const isLoggedin=require('../middlewares/isLoggedin');
const productModel=require('../models/product-model');
const userModels = require("../models/user-models");

router.get("/",function(req,res){
    let error=req.flash("error");
    res.render("index", { error ,loggedin:false});

});


router.get("/shop",isLoggedin,async function(req,res){
    try {
        // Get query parameters
        const sortby = req.query.sortby || 'popular';
        const minPrice = req.query.minPrice ? parseInt(req.query.minPrice) : null;
        const maxPrice = req.query.maxPrice ? parseInt(req.query.maxPrice) : null;
        const discountFilter = req.query.discount;
        
        // Build query object based on actual product model
        let query = {};
        
        // Add price filters
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = minPrice;
            if (maxPrice) query.price.$lte = maxPrice;
        }
        
        // Add discount filter (products with discount > 0)
        if (discountFilter === 'true') {
            query.discount = { $gt: 0 };
        }
        
        // Get products with filters
        let products = await productModel.find(query);
        
        // Apply sorting
        switch(sortby) {
            case 'newest':
                // Sort by MongoDB ObjectId creation time if no createdAt field
                products = products.sort((a, b) => b._id.getTimestamp() - a._id.getTimestamp());
                break;
            case 'price-low':
                products = products.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                products = products.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                products = products.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'popular':
            default:
                // Keep default MongoDB order
                break;
        }
        
        let success = req.flash("success");
        res.render("shop", { 
            products, 
            success, 
            sortby,
            minPrice,
            maxPrice,
            discountFilter
        });
    } catch (error) {
        console.error('Shop route error:', error);
        let products = await productModel.find();
        let success = req.flash("success");
        res.render("shop", { 
            products, 
            success, 
            sortby: 'popular'
        });
    }
});


router.get("/cart",isLoggedin,async function(req,res){
  let user=await userModels.findOne({email:req.user.email})
  .populate("cart");


    res.render("cart",{user});
});

router.get("/addtocart/:productid",isLoggedin,async function(req,res){
let user=await userModels.findOne({email:req.user.email});
user.cart.push(req.params.productid);
await user.save();
req.flash("success","Added to cart");
res.redirect('/shop');
});
module.exports=router;



