const express = require('express')
const app = express()
const dotenv= require ('dotenv')
dotenv.config()
const cors = require('cors')


const emailRoute = require('./routes/emailRoute')


app.use(cors());
app.use(express.json());

app.use('/api', emailRoute)
app.get('/', (req, res)=>{
    res.send("Bulk Email Sender API Running...")
})

const port = process.env.PORT || 5000;
app.listen(port, ()=>console.log(`Server running on port ${port}`))