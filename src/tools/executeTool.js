import {
 searchProducts
} from "../services/product/productService.js";


export const executeTool = async(
    name,
    args
)=>{


    switch(name){


        case "searchProducts":

            return await searchProducts(args);



        default:

            throw new Error(
              `Unknown tool: ${name}`
            );

    }

};