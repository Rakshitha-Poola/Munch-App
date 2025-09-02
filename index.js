const express = require("express")
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const vendorRoutes = require('./routes/vendorRoute')
const bodyParser = require('body-parser')
const firmRoutes = require('./routes/firmRoutes')
const productRoutes = require('./routes/productRoutes')
const cors = require('cors')
const path  = require('path')


const app = express()
dotenv.config()
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB Connected successsfully'))
.catch((error)=>console.log(`Error Occured ${error}`));


const PORT = process.env.PORT || 6000;

app.use(bodyParser.json())
app.use('/vendor', vendorRoutes)
app.use('/firm', firmRoutes)
app.use('/product', productRoutes)
app.use('/uploads', express.static('uploads'));

app.listen(PORT, ()=> {
    console.log(`server running in ${PORT}`)
})

app.use('/', (req, res)=> {
    res.send("welcome")
})