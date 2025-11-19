const button = document.querySelectorAll("button")
const monitor = document.querySelector(".monitor-text")
button.forEach(button => {
    button.addEventListener("click", () => {
        const text = button.textContent
        monitor.textContent = monitor.textContent + text
    })
})