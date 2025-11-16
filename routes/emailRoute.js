const express = require("express");
const router = express.Router();

const {sendBulkEmail} = require("../controllers/emailController")

router.post("/send-bulk-email", sendBulkEmail);


module.exports = router;