let showPassInp = document.querySelector(".showPass")
let range = document.querySelector("#range")
let p = document.querySelector(".row p")
let btn = document.querySelector("button")
let lowercase = document.querySelector("#lowercase")
let uppercase = document.querySelector("#uppercase")
let number = document.querySelector("#number")
let allSymbol = document.querySelector("#symbol")
let showHide = document.querySelector(".showHide")
let copy = document.querySelector(".copy")
let pastpass = document.querySelector(".pastpass")
let showCopyText = document.querySelector(".showText")


let uppercaseLetter = 'ABCDEFGHIJKLMNOPQURSTUVWXYZ'
let lowercaseLetter = 'abcdefghijklmnopqrstuvwxyz'
let numbers = '0123456789'
let symbol = '~!@#$^&*'


function showRange() {
    p.innerHTML = range.value
    range.addEventListener("input", () => {
        p.innerHTML = range.value
    })
}
showRange()

function randomPass() {
    let str = ''
    let arr = []
    let allChars = ''
    allChars += lowercase.checked ? lowercaseLetter : ""
    allChars += uppercase.checked ? uppercaseLetter : ""
    allChars += number.checked ? numbers : ""
    allChars += allSymbol.checked ? symbol : ""

    for (let i = 0; i < p.innerHTML; i++) {
        arr.push(allChars.charAt(Math.floor(Math.random() * allChars.length)))
    }
    arr.forEach((val) => {
        str += val + ''
    })
    showPassInp.value = str
}

btn.addEventListener("click", () => {
    randomPass()
    past()
})

let a = 0
showHide.addEventListener("click", () => {
    if (a == 0) {
        showHide.innerHTML = `<i class="ri-eye-line"></i>`
        showPassInp.type = "password"
        a = 1;
    }
    else if (a == 1) {
        showHide.innerHTML = `<i class="ri-eye-off-line"></i>`
        showPassInp.type = "text"
        a = 0;
    }
})

function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => {
            console.log('Text successfully copied to clipboard');
            showCopyText.style.top = '10px'
        })
        .catch(err => {
            showCopyText.style.top = '10px'
            showCopyText.style.backgroundColor = 'red'
            console.error('Failed to copy text: ', err);
        });
    copy.innerHTML = `<i class="ri-check-double-line"></i>`
    setTimeout(() => {
        copy.innerHTML = `<i class="ri-file-copy-line"></i>`
        showCopyText.style.top = '-50px'
    }, 2000);
}

copy.addEventListener('click', () => {
    copyToClipboard(showPassInp.value);
});


let arr = []
function past() {
    let p = document.createElement("p")
    p.textContent = showPassInp.value
    arr.push(showPassInp.value)
    pastpass.appendChild(p)

    if (arr.length > 5) {
        arr.shift()
        pastpass.firstElementChild.remove()
    }

    let para = document.querySelectorAll("p")
    para.forEach((e) => {
        e.addEventListener("click", () => {
            copyToClipboard(showPassInp.value)
        })
    })
}



