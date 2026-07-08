import ProductModel from "../../models/ProductModel.js";


export const searchProducts = async ({
  keyword,
  category,
  minPrice,
  maxPrice,
}) => {

  try {

    const query = {};


    // Search by product name
    if (keyword) {

      query.name = {
        $regex: keyword,
        $options: "i",
      };

    }


    // Category filter
    if (category) {

      query.category = category.toLowerCase();

    }


    // Price filter
    if (minPrice || maxPrice) {

      query.price = {};

      if (minPrice) {
        query.price.$gte = minPrice;
      }


      if (maxPrice) {
        query.price.$lte = maxPrice;
      }

    }


    const products = await ProductModel
      .find(query)
      .select(
        "name price image category ratings stock discountPercentage"
      )
      .limit(5)
      .lean();


    return products;


  } catch(error){

    console.error(
      "Product search error:",
      error.message
    );

    throw error;

  }

};