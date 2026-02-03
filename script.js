let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-el")

let count = 0


function increment() {
    count += 1
    countEl.textContent = count
    console.log('incremented doh')
}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}



function clear() {
    console.log('clicked')
    count = 0
    countEl.textContent = count
    countStr = ''
    saveEl.textContent = countStr

}