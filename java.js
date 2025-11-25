const body = document.body;
const container = document.querySelector('.container')


body.setAttribute("style", "display: flex; justify-content: center; align-items: center;")
container.setAttribute("style", "display: flex; flex-wrap: wrap; width: 640px; height: 640px; border: 2px solid #333; background-color: lightblue;")


function createDivs() {
    for (let i = 1; i <= 256; i++){
        const div = document.createElement("div");
        div.classList.add('cube-'+ i);
        div.setAttribute("style", "flex: 0 0 calc(100% / 16); height: calc(100%/16); box-sizing: border-box; border: solid 1px #ccc; background-color: lightblue;")
        container.appendChild(div);
    }
};

createDivs();


const allDivs = document.querySelectorAll(".container > div");


allDivs.forEach((div) => {
    div.addEventListener("mouseover", () => div.style.backgroundColor = "red");
});




