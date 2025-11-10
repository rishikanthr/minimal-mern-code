const mongoose = require('mongoose');

const wasteSchema = new mongoose.Schema({
    name:{type:String ,  required:true},
    date:{type:String , required:true},
    vehicleId:{type:Number , required:true , unique:true},
    quantity:{type:Number , required:true , min:1}
});

module.exports = mongoose.model('Waste',wasteSchema);