import express from "express";
import { searchProducts } from "../services/product/productService.js";


const router = express.Router();


router.get("/products", async(req,res)=>{

    try{

        const products = await searchProducts({
            category:"electronics"
        });


        res.json({
            success:true,
            products
        });


    }catch(error){

        res.status(500).json({
            success:false,
            message:error.message
        });

    }

});


export default router;