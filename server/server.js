const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/freelancehub")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err))


// Import Models
const Order = require("./models/Order")
const Feedback = require("./models/Feedback")


// ===============================
// ORDER API
// ===============================

// Submit order
app.post("/order", async(req,res)=>{

try{

const newOrder = new Order(req.body)

await newOrder.save()

res.json({
message:"Order submitted successfully"
})

}catch(error){

res.status(500).json({
message:"Error saving order"
})

}

})


// Get orders (admin)
app.get("/orders", async(req,res)=>{

const orders = await Order.find()

res.json(orders)

})



// ===============================
// FEEDBACK API
// ===============================

// Submit feedback
app.post("/feedback", async(req,res)=>{

try{

const feedback = new Feedback(req.body)

await feedback.save()

res.json({
message:"Feedback saved successfully"
})

}catch(error){

res.status(500).json({
message:"Error saving feedback"
})

}

})


// Get all feedback
app.get("/feedbacks", async(req,res)=>{

const feedbacks = await Feedback.find().sort({date:-1})

res.json(feedbacks)

})




// ===============================
// START SERVER
// ===============================

const PORT = 5000

app.listen(PORT,()=>{

console.log(`Server running on port ${PORT}`)

})