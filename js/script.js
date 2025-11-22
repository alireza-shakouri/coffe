let $ = document

let mainImage = $.querySelectorAll(".main-image")
let mainLeftImage = document.querySelector(".main-left-image")
// console.log(mainImage);
mainImage[0].addEventListener("click",function () {
    mainLeftImage.setAttribute("src","./images/hero-3-1.png")
})
mainImage[1].addEventListener("click",function () {
    mainLeftImage.setAttribute("src","./images/hero-2-1.png")
})
mainImage[2].addEventListener("click",function () {
    mainLeftImage.setAttribute("src","./images/hero-1-min.png")
})


let goUpBtn = $.querySelector(".goup")
goUpBtn.addEventListener("click",function () {
    window.scrollTo(0,0)    
})

let toggleNavIcon = $.querySelector(".mobile-nav-icon")
let mobileNavWrapper = $.querySelector(".mobile-nav-wrapper")
let mobileNavClose = $.querySelector(".mobile-nav-close")
let overlay = $.querySelector(".test")

toggleNavIcon.addEventListener("click",function () {
    mobileNavWrapper.style.right = "0px"
    overlay.classList.add("overlay")
})
mobileNavClose.addEventListener("click",function () {
    mobileNavWrapper.style.right = "-300px"
    overlay.classList.remove("overlay")
})
overlay.addEventListener("click",function () {
    mobileNavWrapper.style.right = "-300px"
    overlay.classList.remove("overlay")
})
