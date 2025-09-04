const mongoose = require('mongoose')

module.exports = async () =>{
    const url = process.env.DB;
    try{
        await mongoose.connect(url)
        console.log("Connected to MongoDB")
    } catch(err) {
        console.log("Connection is Failed!:",err.message);
        process.exit(1);
    }
}
