export const productTools = [
  {
    functionDeclarations: [
      {
        name: "searchProducts",

        description:
          "Search products from ecommerce database. Use this when user asks for products, categories, price range, recommendations, or shopping suggestions.",

        parameters: {
          type: "OBJECT",

          properties: {
            keyword: {
              type: "STRING",
              description:
                "Product name or keyword user is searching for",
            },

            category: {
              type: "STRING",
              description:
                "Product category like clothing, footwear, electronics, furniture",
            },

            maxPrice: {
              type: "NUMBER",
              description:
                "Maximum price user wants to spend",
            },

            minPrice: {
              type: "NUMBER",
              description:
                "Minimum price user wants to spend",
            },
          },
        },
      },
    ],
  },
];