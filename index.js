let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")
let count = 0

function increment() {
    count++
    countEl.innerText = count
}

function save() {
    saveEl.innerText += " " + count + " - "
    console.log(count)
    countEl.innerText = 0
    count = 0
}

