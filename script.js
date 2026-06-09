const container = document.querySelector(".container");

function getRandomColor(){
    const r = Math.floor(Math.random()*256);
    const g = Math.floor(Math.random()*256);
    const b = Math.floor(Math.random()*256);
    return `rgb(${r},${g},${b})`;
}
for (let i=0;i<256;i++){
    let div = document.createElement("div");
    div.className = "square-grid";
    container.appendChild(div);
    div.dataset.interactions = 0;
    div.style.opacity = 0;
    div.addEventListener("mouseover",() => {
        let interactions = parseInt(div.dataset.interactions);

        if (interactions == 0){

            div.style.backgroundColor = getRandomColor();
        }
        if (interactions<10){
            div.style.opacity = 0.1*interactions;
        }
        else {
            div.style.opacity = 1;
        }
        interactions++;
        div.dataset.interactions = interactions;
    })
    div.addEventListener("mouseleave", function (){
        setTimeout(function() {
        div.style.backgroundColor = "black";
        }, 1000);
    })
}
function createGrid(noSquares){
    container.innerHTML = "";
    const squareSize = 100/noSquares;
    for (let i=0;i<noSquares*noSquares;i++){
        let div = document.createElement("div");
        div.className = "square-grid";
        container.appendChild(div);
        div.style.width = `${squareSize}%`;
        div.style.height = `${squareSize}%`;
        div.addEventListener("mouseover",() => {
            div.style.backgroundColor = getRandomColor();
        })
        div.addEventListener("mouseleave", function (){
            setTimeout(function() {
            div.style.backgroundColor = "white";  
            }, 1000);
        })
}}

const button = document.querySelector("button");
button.addEventListener("click",(event)=>{
    const no = prompt("Enter number of squares per side",16);
    createGrid(no);
})
