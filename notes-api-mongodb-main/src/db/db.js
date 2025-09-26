const mongoose = require('mongoose');

function connectToDB(){
    mongoose.connect('mongodb+srv://priyanshu47666:%23Zm66kuf5d%23@cluster0.ytkuvpt.mongodb.net/')
    .then(()=>{
        console.log('db is connected')
    });
}

module.exports = connectToDB;
