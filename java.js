const body = document.body;
const container = document.querySelector('.container')


body.setAttribute("style", "display: flex; justify-content: center; align-items: center; flex-direction: column;")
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

function getRandomColor() {
    let letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random()*16)];
    };
    return color.toString();
};

//cambiar el igual === por == para probar

//probar con el ++ (ese si suma numeros, (averiguar por que));
// aprender como sumar cuando el valor es una cadena en js, para no tener que usar el dataset y modificar directamente la opacity;

//container.style.opacity = 0;
/*let number = +container.style.opacity;
console.log(typeof(number));
let actNumber = number + 0.1;
console.log(actNumber);
container.style.opacity = actNumber;
console.log(container.style.opacity)*/
//console.log(container.style.opacity == no);


allDivs.forEach((div) => {
    div.addEventListener("mouseover", () => {
        div.style.backgroundColor = getRandomColor();
        if (div.style.opacity === '0'|| div.style.opacity === '0.1'|| div.style.opacity === '0.2'|| div.style.opacity === '0.3'|| div.style.opacity === '0.4'|| div.style.opacity === '0.5'|| div.style.opacity === '0.6'|| div.style.opacity === '0.7'|| div.style.opacity === '0.8'|| div.style.opacity === '0.9'){
            let number = +div.style.opacity;
            let actNumber = number + 0.1;
            div.style.opacity = actNumber;
        }else{
            div.style.opacity = 0;
        }
    });
})


const button = document.createElement("button");


button.setAttribute("style", "padding: 20px; margin-bottom: 20px;")
button.textContent = "button"


body.prepend(button);

//--------------------------------------------------------------------------------

button.addEventListener("click", () => {
    let newGrid = prompt("Please, insert here a number between 0 and 100");
    if (newGrid != null && newGrid > 0 && newGrid < 100) {
        allDivs.forEach((div) => {
            div.remove();
        })
       let totalCubes = newGrid * newGrid;

       function createDivs2() {
        for (let i = 1; i <= totalCubes; i++){
            const div = document.createElement("div");
            div.classList.add('cube-'+ i);
            div.setAttribute("style", "flex: 0 0 calc(100%/23) ; height:calc (100%/23) ;box-sizing: border-box; border: solid 1px #ccc; background-color: lightblue;")
            div.style.flex = '0 0 calc(100% /' + newGrid.toString() + ')';
            div.style.height = 'calc(100% /' + newGrid.toString() + ')';

            container.appendChild(div);
        }
    }; 
    createDivs2()
    }
});







