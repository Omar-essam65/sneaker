

  let current=0
  setInterval(()=>{
    const s=document.querySelectorAll('.slide')
    s.forEach(slide=>slide.classList.remove('active'))
    current=(current+1)%slides.length
    s[current].classList.add('active')
  },3000)
}

const loginForm=document.getElementById('loginForm')
if(loginForm){
  loginForm.addEventListener('submit',function(e){
    e.preventDefault()
    const email=document.getElementById('email').value.trim()
    const password=document.getElementById('password').value.trim()
    const errorDiv=document.getElementById('errorMessages')
    errorDiv.textContent=''
    if(!email||!/\S+@\S+\.\S+/.test(email)){errorDiv.textContent='Please enter a valid email.';return}
    if(!password){errorDiv.textContent='Password is required.';return}
    alert('Login successful!')
  })
}

function addToCart(name, price){
  let cart=JSON.parse(localStorage.getItem('cart'))||[]
  const existing=cart.find(i=>i.name===name)
  if(existing) existing.quantity+=1
  else cart.push({name, price, quantity:1})
  localStorage.setItem('cart', JSON.stringify(cart))
  window.location.href='cart.html'
}

const cart=JSON.parse(localStorage.getItem('cart'))||[]
const table=document.getElementById('cartTable')
let total=0
if(table){
  cart.forEach(item=>{
    const row=table.insertRow()
    row.insertCell(0).textContent=item.name
    row.insertCell(1).textContent='$'+item.price
    row.insertCell(2).textContent=item.quantity
    total+=item.price*item.quantity
  })
  const totalPrice=document.getElementById('totalPrice')
  if(totalPrice) totalPrice.textContent='Total: $'+total
}

const password = document.getElementById("password")
const strengthBar = document.getElementById("strength-bar")
const strengthText = document.getElementById("strength-text")

password.addEventListener("input", () => {
  let strength = 0
  const value = password.value

  if (value.length >= 6) strength++
  if (/[A-Z]/.test(value)) strength++
  if (/[0-9]/.test(value)) strength++
  if (/[^A-Za-z0-9]/.test(value)) strength++

  if (strength === 1) {
    strengthBar.style.width = "25%"
    strengthBar.style.background = "red"
    strengthText.textContent = "Weak"
  } 
  else if (strength === 2) {
    strengthBar.style.width = "50%"
    strengthBar.style.background = "orange"
    strengthText.textContent = "Medium"
  } 
  else if (strength === 3) {
    strengthBar.style.width = "75%"
    strengthBar.style.background = "blue"
    strengthText.textContent = "Good"
  } 
  else if (strength === 4) {
    strengthBar.style.width = "100%"
    strengthBar.style.background = "green"
    strengthText.textContent = "Strong"
  } 
  else {
    strengthBar.style.width = "0%"
    strengthText.textContent = ""
  }
})

