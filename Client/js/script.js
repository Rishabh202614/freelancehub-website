// ===============================
// ORDER FORM SUBMISSION
// ===============================

const orderForm = document.getElementById("orderForm")

if(orderForm){

orderForm.addEventListener("submit", async function(e){

e.preventDefault()

const orderData = {

name: document.getElementById("name").value,
email: document.getElementById("email").value,
phone: document.getElementById("phone").value,
projectType: document.getElementById("projectType").value,
deadline: document.getElementById("deadline").value,
description: document.getElementById("description").value

}

try{

const response = await fetch("http://localhost:5000/order",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(orderData)

})

const data = await response.json()

alert("✅ Project request submitted successfully!")

orderForm.reset()

}catch(error){

alert("❌ Error submitting request")

}

})

}



// ===============================
// ADMIN DASHBOARD - LOAD ORDERS
// ===============================

async function loadOrders(){

const orderList = document.getElementById("orders")

if(!orderList) return

try{

const response = await fetch("http://localhost:5000/orders")

const orders = await response.json()

orderList.innerHTML = ""

orders.forEach(order => {

const li = document.createElement("li")

li.innerHTML = `

<b>Name:</b> ${order.name} <br>
<b>Email:</b> ${order.email} <br>
<b>Phone:</b> ${order.phone} <br>
<b>Project:</b> ${order.projectType} <br>
<b>Deadline:</b> ${order.deadline} <br>
<b>Description:</b> ${order.description}

<hr>

`

orderList.appendChild(li)

})

}catch(error){

orderList.innerHTML = "Error loading orders"

}

}

loadOrders()



// ===============================
// SIMPLE NAVIGATION ACTIVE LINK
// ===============================

const navLinks = document.querySelectorAll("nav a")

navLinks.forEach(link => {

if(link.href === window.location.href){

link.style.color = "#60a5fa"

}

})



// ===============================
// SIMPLE HERO BUTTON SCROLL
// ===============================

const heroBtn = document.querySelector(".btn")

if(heroBtn){

heroBtn.addEventListener("click",function(){

window.location.href = "order.html"

})

}
async function loadFeedback(){

const res = await fetch("http://localhost:5000/feedbacks")

const feedbacks = await res.json()

const container = document.getElementById("feedbackList")

if(!container) return

container.innerHTML=""

feedbacks.forEach(f=>{

const div=document.createElement("div")

div.className="feedback-card"

div.innerHTML=`
<h4>${f.name}</h4>
<p>${f.message}</p>
`

container.appendChild(div)

})

}

loadFeedback()