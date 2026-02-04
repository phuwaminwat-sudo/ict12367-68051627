const count = document.querySelector(".count")
const inpun = document.querySelector(".count")
inpun.addEventListener("keyup", () =>{
    count.innerHTML=inpun.value.length
})