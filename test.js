const axios = require("axios")
const { url } = require("inspector")
const { type } = require("os")
require("dotenv").config()

async function sendWhatsappTemplate(){
    const response = await axios({
        url:"https://graph.facebook.com/v22.0/854732017716786/messages",
        method:'POST',
        headers:{
            "Authorization":`Bearer ${process.env.WHATSAPP_TOKEN}`,
            "Content-Type":"application/json"
        },
        data:JSON.stringify({
            messaging_product:"whatsapp",
            to:"918531058742",
            type:"template",
            template:{
                name:"intro",
                language:{"code":"en"}
            }
        })
 } )
 console.log(response);
 
}

sendWhatsappTemplate()
