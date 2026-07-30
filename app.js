let bulb = document.querySelector("img")
let btn = document.querySelector("button")

function toggle(){
    if(bulb.src.match("on")){
        bulb.src="./assets/off.png"
        btn.innerHTML="ON"
        btn.style.backgroundColor="lightblue"
        btn.style.color="black"
    }else{
        bulb.src="./assets/on.jpg"
        btn.innerHTML="OFF"
        btn.style.backgroundColor="lightgreen"
        btn.style.color="white"
    }
}

btn.addEventListener("click" , toggle)
