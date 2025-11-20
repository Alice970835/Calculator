let num = []
let mun = 0
let operate = []
const operation = {
    '+': (a,b) => a + b,
    '-': (a,b) => a - b,
    'x': (a,b) => a * b,
    '÷': (a,b) => a / b,
}
const button = document.querySelectorAll("button")
const monitor = document.querySelector(".monitor-text")
monitor.textContent = "0"
button.forEach(button => {
    button.addEventListener("click", () => {
        if (button.textContent === "C") {
            monitor.textContent = "0"
            num = []
            mun = 0
            operate = []
            return
        }
        if (button.textContent === '=') {
            monitor.textContent = operating()
            console.log(num)
            console.log(operate)
            return
        }
        if (button.classList.contains("operation")) {
            mun ++
            operate.push(button.textContent)
            monitor.textContent = ""
            console.log(num)
            console.log(operate)
            return
        }
        if (monitor.textContent.length > 9) {
            monitor.textContent = "ERROR"
            return
        }
        else if (monitor.textContent === "ERROR") {
            return
        }
        if (button.classList.contains("num")) {
            if (monitor.textContent === "0") {
                monitor.textContent = ""
                const text = button.textContent
                monitor.textContent = monitor.textContent + text
                num[mun] = monitor.textContent
            }
            else {const text = button.textContent
            monitor.textContent = monitor.textContent + text
            num[mun] = monitor.textContent
            }
        }
    })
})



function operating() {
    if (num.length < 2 || operate.length < 1) {
        return
    }
    let result = parseInt(num[0])
    for (let i = 1; i < num.length; i ++) {
        console.log(num)
        console.log(operate)
        let lastnum = parseInt(num[i-1])
        let Nextnum = parseInt(num[i])
        let operatenum = operate[i-1]
        const operatefunction = operation[operatenum]
        if (i < 2) {
            result = operatefunction(lastnum,Nextnum)
        }
        else {
            result = operatefunction(result,Nextnum)
        }
    }
    return result

}