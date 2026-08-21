const axios = require("axios");


// ======================================
// Formater un numéro camerounais
// ======================================

const formatCameroonNumber = (telephone) => {

    if (!telephone) {
        return null;
    }

    let number = telephone.toString().replace(/\s+/g, "");

    // 693401863 -> 237693401863
    if (number.startsWith("6") && number.length === 9) {
        return `237${number}`;
    }

    // +237693401863 -> 237693401863
    if (number.startsWith("+237")) {
        return number.substring(1);
    }

    // 237693401863
    if (number.startsWith("237")) {
        return number;
    }

    return number;
};


// ======================================
// Envoyer un SMS
// ======================================

const sendSMS = async (telephone, message) => {

    try {

        const number = formatCameroonNumber(telephone);

        if (!number) {

            console.log(
                "Impossible d'envoyer le SMS : numéro absent."
            );

            return {
                success: false,
                error: "Numéro de téléphone absent"
            };

        }


        if (!process.env.ETECH_SMS_TOKEN) {

            console.log(
                "ETECH_SMS_TOKEN absent : SMS non envoyé."
            );

            return {
                success: false,
                simulated: true,
                error: "Token ETECH SMS absent"
            };

        }


        console.log("====================================");
        console.log("ENVOI SMS KARTA");
        console.log("Téléphone :", number);
        console.log("====================================");


        const response = await axios.post(

            process.env.ETECH_SMS_API_URL,

            {
                to: number,
                sender: process.env.ETECH_SMS_SENDER,
                message: message
            },

            {
                headers: {
                    Authorization:
                        `Bearer ${process.env.ETECH_SMS_TOKEN}`,

                    "Content-Type":
                        "application/json"
                },

                timeout: 15000

            }

        );


        console.log(
            "SMS envoyé avec succès :",
            response.data
        );


        return {

            success: true,

            data: response.data

        };

    } catch (error) {

        console.error(
            "ERREUR ENVOI SMS :",
            error.response?.data ||
            error.message
        );


        return {

            success: false,

            error:
                error.response?.data ||
                error.message

        };

    }

};


// ======================================
// Envoyer WhatsApp
// ======================================

const sendWhatsApp = async (telephone, message) => {

    console.log("====================================");
    console.log("WHATSAPP ENCORE EN MODE SIMULATION");
    console.log("Téléphone :", telephone);
    console.log("Message :", message);
    console.log("====================================");


    return {

        success: true,

        simulated: true

    };

};


module.exports = {

    sendSMS,
    sendWhatsApp

};