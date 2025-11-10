const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Waste = require('../models/Waste');

router.get("/show", async(req,res)=>{
    const vehId = req.query.id;
    const success = await Waste.findOne({vehicleId:vehId});
    if(!success){
        return res.status(404).json({message:"ID not found"});
    }
    return res.status(200).json(success);
});

router.get("/showAll", async(req,res)=>{
    const success = await Waste.find();
    if(!success){
        return res.status(404).json({message:"ID not found"});
    }
    return res.status(200).json(success);
});

router.post("/add", async(req,res)=>{
    try{
        const newWaste = new Waste(req.body);
        await newWaste.save();
        if(!newWaste){
            return res.status(404).json({message:"Already there"});
        }
        return res.status(200).json({message:"Added successfully"});
    }
    catch(err){
        console.log(err.message);
        return res.status(404).json({message:err.message});
    }
});

router.put("/update", async(req,res)=>{
    try{
        const upWasteId = await Waste.updateOne({vehicleId:req.query.id},req.body);
        if(!upWasteId){
            return res.status(404).json({message:"Not there"});
        }
        return res.status(200).json({message:"Updated successfully"});
    }
    catch(err){
        console.log(err.message);
        return res.status(404).json({message:err.message});
    }
});

router.delete("/remove", async(req,res)=>{
    try{
        const delWasteId = await Waste.deleteOne({vehicleId:req.query.id});
        if(!delWasteId){
            return res.status(404).json({message:"Not there"});
        }
        return res.status(200).json({message:"Deleted successfully"});
    }
    catch(err){
        console.log(err.message);
        return res.status(404).json({message:err.message});
    }
});


module.exports = router;
