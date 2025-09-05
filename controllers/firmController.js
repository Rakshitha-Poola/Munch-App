
const Firm = require('../models/Firm')
const Vendor = require('../models/Vendor')
const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        cb(null, 'uploads/'); // folder to save uploaded images
    },
    filename: function(req, file, cb) {
        // Save file with original name + timestamp
        cb(null, Date.now() + path.extname(file.originalname));
    }
});
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true); // accept file
    } else {
        cb(new Error('Only images are allowed!'), false);
    }
};


const upload = multer({ storage: storage, fileFilter: fileFilter });

const addFirm = async(req, res) => {

    try{
        const {firmName, area, category, region, offer} = req.body
        const image = req.file? req.file.filename : undefined;
        const vendor = await Vendor.findById(req.vendorId)
        if(!vendor){
            return res.status(404).json({message:"vendor not found"})
        }
        const firm = new Firm({
            firmName, area, category, region, offer, image, vendor:vendor._id
        })

        const savedFirm = await firm.save()

        vendor.firm.push(savedFirm)
        await vendor.save()
        return res.status(200).json({message:"Firm added successfully"})
    }catch(error){
            console.log(error)
            res.status(500).json("Internal server error")
    }
    
    

}

const deleteFirmById = async(req, res) => {
    try {
        const firmId = req.params.firmId
        const deletedFirm = Firm.findByIdAndDelete(firmId)

        if(!deletedFirm){
            return res.status(404).json({error:"Firm not found"})
        }
    } catch (error) {
        console.log(error)
            res.status(500).json("Internal server error")
    }
}

module.exports = {addFirm: [upload.single('image'), addFirm], deleteFirmById}