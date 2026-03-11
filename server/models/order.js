const mongoose = require("mongoose")

// Order Schema
const OrderSchema = new mongoose.Schema({

name: {
type: String,
required: true
},

email: {
type: String,
required: true
},

phone: {
type: String,
required: true
},

projectType: {
type: String,
required: true
},

deadline: {
type: String
},

description: {
type: String,
required: true
},

createdAt: {
type: Date,
default: Date.now
}

})

// Export Model
module.exports = mongoose.model("Order", OrderSchema)