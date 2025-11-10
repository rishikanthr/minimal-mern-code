const express = require('express');
const cors = require('cors');
const mongoose =  require('mongoose');
const wasteRoute = require('./routes/wastes');
const app = express();
const PORT = 5000;

app.use(express.json());
app.use(cors());
app.use('/api/waste',wasteRoute);

mongoose.connect('mongodb://localhost:27017/WasteManagement')
    .then(()=>{console.log("MongoDB connected successfully")})
    .catch((err)=>console.error(err.message));

app.listen(PORT,()=>{
    console.log(`Server is running at port ${PORT}`);
});