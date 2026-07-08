import ai from "../../lib/gemini.js";
import { SYSTEM_PROMPT } from "../../ai/prompt.js";
import { productTools } from "../../ai/tools.js";
import { executeTool } from "../../tools/executeTool.js";


export const chatWithAI = async (message) => {

  try {

    // First Gemini call
    const response = await ai.models.generateContent({

      model: "gemini-2.5-flash",

      contents: [
        {
          role: "user",
          parts: [
            {
              text: message,
            },
          ],
        },
      ],

      config: {

        systemInstruction: SYSTEM_PROMPT,

        tools: productTools,

      },

    });


    /*
      Check whether Gemini wants
      to call a tool
    */

    const functionCalls = response.functionCalls;


    if (!functionCalls || functionCalls.length === 0) {

      return response.text;

    }


    /*
      Execute requested tools
    */

    const toolResponses = [];


    for (const call of functionCalls) {

      const result = await executeTool(
        call.name,
        call.args
      );


      toolResponses.push({

        functionResponse: {

          name: call.name,

          response: {
            result,
          },

        },

      });

    }


    /*
      Send tool result back to Gemini
    */

    const finalResponse = await ai.models.generateContent({

      model: "gemini-2.5-flash",

      contents: [

        {
          role: "user",

          parts: [
            {
              text: message,
            },
          ],
        },


        {
          role: "model",

          parts: [
            ...response.candidates[0]
              .content
              .parts,
          ],

        },


        {
          role: "user",

          parts: toolResponses,

        },

      ],


      config: {

        systemInstruction: SYSTEM_PROMPT,

      },

    });


    return finalResponse.text;


  } catch(error) {

    console.error(
      "AI Agent Error:",
      error.message
    );

    throw error;

  }

};