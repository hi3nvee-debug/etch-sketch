const gridContainer = document.querySelector(".grid-container")
gridContainer.setAttribute("style", "width: 800px; height: 800px; display: flex; flex-wrap: wrap;")

const body = document.querySelector("body")
const userInput = document.createElement("button")
userInput.textContent = "Enter a number";
userInput.setAttribute("style", "margin-bottom: 24px;");
body.prepend(userInput);

let gridSize = 16;

for (i = 0; i < gridSize * gridSize; i++){
    const grid = document.createElement("div")
    const length = 800 / gridSize

    grid.setAttribute("style", "width: " + length + "px; height: " + length + "px; ");
    gridContainer.appendChild(grid);

    grid.addEventListener("mouseover", ()=> {
        grid.style.backgroundColor = "lightblue";
    });

    grid.addEventListener("mouseleave", ()=> {
        grid.style.backgroundColor = "white";
    })

}

userInput.addEventListener("click", ()=> {
    let input = prompt("Enter a number between 1-100")
    let number = parseInt(input)

    gridContainer.innerHTML = "";

    if (number < 1 || number > 100 || !Number.isInteger(number)){
        alert("Not a valid number!");
    } else {
        for (i = 0; i < number * number; i ++){
            
            const newGrid = document.createElement("div")
            const newLength = 800 / number

            newGrid.setAttribute("style", "width: " + newLength + "px; height: " + newLength + "px; ");
            gridContainer.appendChild(newGrid);

            newGrid.addEventListener("mouseover", ()=> {
                newGrid.style.backgroundColor = "lightblue";
            });

            newGrid.addEventListener("mouseleave", ()=> {
            newGrid.style.backgroundColor = "white";
            });
            
            }
        

    }


});