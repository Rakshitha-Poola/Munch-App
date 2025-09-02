const Vendor = require('../models/Vendor')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const dotenv = require('dotenv')

dotenv.config()

const secretkey = process.env.SECRETKEY

const vendorRegister = async(req, res) => {
    const {username, email, password} = req.body
    try{
        const vendorEmail = await Vendor.findOne({email})
        if(vendorEmail){
            return res.status(400).json('Email already taken')
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        const newVendor = new Vendor({
            username, 
            email,
            password:hashedPassword
        })
        await newVendor.save()
        res.status(201).json({message: "Vendor registerd successfully"})
        console.log("registerd successfully")
    }catch(error){
        console.log(error)
        res.status(500).json({error: "Internal server error"})
    }

}

const vendorLogin = async(req, res) => {
    const {email, password} = req.body;

    try{
        const vendor = await Vendor.findOne({email})
        console.log(vendor)
        if(!vendor || !(await bcrypt.compare(password, vendor.password))){
            return res.status(400).json({error: "Invalid username or password"})
        }
        const token = jwt.sign({vendorId: vendor._id},secretkey, {expiresIn:'1h'})
        res.status(200).json({success: "Login successful",  token},)
        console.log(email, "this is token", token)
    }catch(error){
        console.log(error)
        res.status(400).json({error: "Internal server error"})
    }
}

const getAllVendors = async(req, res) => {
    try {
            const vendors = await Vendor.find().populate("firm")
            res.json({vendors})
    } catch (error) {
      console.log(error)  
      res.status(500).json({message:"Internal server error"})
    }
}

const getVendorById = async(req, res) => {
    const vendorId = req.params.id 
    try {
        const vendor = await Vendor.findById(vendorId).populate("firm")
        if(!vendor){
            return res.status(404).json({error:"Vendor not found"})
        }
        res.status(200).json({vendor})
    } catch (error) {
        console.log(error)
        res.status(500).json({error: "Internal server error"})
    }
}
module.exports = {vendorRegister, vendorLogin, getAllVendors, getVendorById}