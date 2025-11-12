'use strict';

let gridBoxes = document.querySelectorAll("#shape-grid div"); 
let shapesDataArray = [];
let currentIndex = 0;
let createButton = document.getElementById("create-shape");
let shapeSelector = document.getElementById("shape-selector");
let colorSelector = document.getElementById("color-selector");
let shapeGrid = document.getElementById("shape-grid");
let resetButton = document.getElementById("reset-grid");

createButton.onclick = createShape;
shapeGrid.onclick = showShapeInfo;

resetButton.onclick = function() {
  for (let i = 0; i < gridBoxes.length; i++) {
    gridBoxes[i].innerHTML = "";
  }
  
  shapesDataArray = [];
  currentIndex = 0;
  
  alert("The Shape Factory hsa been reset!")
}

class Shape {
  constructor(type, color) {
    this._name = type;
    this._colour = color;
    this.id = shapesDataArray.length;
  }

  get name() {
    return this._name;
  }

  get colour() {
    return this._colour;
  }

  getInfo() {
    return "Shape ID: " + this.id + " | Type: " + this.name + " | Color: " + this.colour;
  }
}

function createShape() {
  let chosenShape = shapeSelector.value;
  let chosenColor = colorSelector.value;

  if (currentIndex >= gridBoxes.length) {
    console.log("No more space for shapes! Please reset the Shape Factory.");
    return;
  }

  const newShape = new Shape(chosenShape, chosenColor);
  shapesDataArray.push(newShape);

  let newShapeHTML = 
    `<div class="shape ${newShape.name}" style="background-color: var(--color-${newShape.colour})"data-id="${newShape.id}"></div>`;
  
  gridBoxes[currentIndex].insertAdjacentHTML('beforeend', newShapeHTML);
  currentIndex++;

  console.log("Created a " + newShape.colour + " " + newShape.name);
}

function showShapeInfo(e) {
  let targetElement = e.target;
  
  if (targetElement.className && targetElement.className.includes("shape")) { 
    let shapeID = parseInt(targetElement.dataset.id);
    let shapeObject = shapesDataArray[shapeID];
    
    console.log(shapeObject.getInfo());
  } else {
    console.log("You clicked on an empty box or grid area.");
  }
}