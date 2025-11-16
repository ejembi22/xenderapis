const sgMail = require("@sendgrid/mail");
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

exports.sendBulkEmail = async (req, res)=>{
    const {
        fromName,
        fromEmail,
        replyTo,
        subject,
        message,
        sendAsHtml,
        recipients,
    } = req.body

    try{
        if(!recipients || recipients.length === 0){
            return res.status(400).json({
                success:false,
                error: "Recipients list is empty"
            });
        }

        // keep text formatting exactly from textarea

        const textVersion = message;

        //convert new lines to <br> for HTML VERSION

        const htmlVersion = message.replace(/\n/g, "<br>");


        const formattedMsgs = recipients.map((email)=>({
            to:email.trim(),
            from:{
                email: fromEmail,
                name: fromName,
            },
            replyTo: replyTo || fromEmail,
            subject,
            //text version always included
            text: textVersion,
            //html version only if user chose send as html

            html: sendAsHtml ? `<div style="white-space: pre-line;">${htmlVersion}</div>` : undefined,
        }))

        await sgMail.send(formattedMsgs);

        return res.json({
            success:true,
            sent:recipients.length,
            message: "Emails sent successfully!",

        })
    }  catch (error){
        console.error("SendGrid Error:", error.response?.body || error)

        return res.status(500).json({
            success: false,
            error: "Failed to send emails",
            details: error.response?.body
        })
    }
}

