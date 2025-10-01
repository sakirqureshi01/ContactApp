const express = require('express')
const app = express()
const routing = require('./Router/cntRouter')
require('dotenv').config()



const {connectDb} = require('./config/db')
const cors = require('cors')

const model = require('./model/contactSchema')

let PORT = process.env.PORT;
connectDb()
app.use(cors())

app.use(express.json())
app.use('/api', routing)

app.get('/', (req,res) =>{
    res.send('Contact Application')
})

app.listen(PORT, err =>{
    if(err) throw err;
    console.log(`Server is running on Port ${PORT}`);
})
