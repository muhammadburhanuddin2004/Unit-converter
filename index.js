let inputBtn = document.getElementById("input-btn")
let input = document.getElementById("input-el")
let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")
inputBtn.addEventListener("click", function () {
    let value = input.value
    let meter = value * 3.281
    let feet = value / 3.281
    lengthEl.textContent = `${value} meters = ${meter.toFixed(3)} feet
                        |    ${value} feet = ${feet.toFixed(3)} meter`

    let liter = value / 0.264
    let gallon = value * 0.264
    volumeEl.textContent = `${value} liters = ${gallon.toFixed(3)} gallons
                        |   ${value} gallons = ${liter.toFixed(3)} liters`

    let kg = value / 2.204
    let pound = value * 2.204
    massEl.textContent = `${value} kilos = ${pound.toFixed(3)} pounds
                        | ${value} pounds = ${kg.toFixed(3)} kilos`

})
