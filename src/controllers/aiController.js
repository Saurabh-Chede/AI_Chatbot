import { chatWithAI } from "../services/ai/chatService.js";


export const chatController = async(req,res)=>{

    try{

        const {message}=req.body;


        if(!message){

            return res.status(400).json({
                success:false,
                message:"Message is required"
            });

        }


        const reply = await chatWithAI(message);


        return res.status(200).json({

            success:true,

            reply

        });



    }catch(error){

        return res.status(500).json({

            success:false,

            message:"AI response failed"

        });

    }

};