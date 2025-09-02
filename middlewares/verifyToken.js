const Vendor = require('../models/Vendor')
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')

dotenv.config()
secretkey = process.env.SECRETKEY 

const verifyToken = async(req, res, next) => {
    const token = req.headers.token;
    
    if(!token){
        return res.status(400).json({error: "Token is required"})
    }

    try{
        const decodedToken = jwt.verify(token, secretkey)
        const vendor = await Vendor.findById(decodedToken.vendorId)

        if(!vendor){
            return res.status(400).json({error:"vendor not found"
            })
        }
        req.vendorId =  vendor._id
        next()

    }catch(error){
        console.error(error)
       return  res.status(500).json({Error: 'Invalid token'})

    }
}

module.exports = verifyToken