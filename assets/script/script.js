'use strict';

let boxes = document.querySelectorAll("#shape-grid div");
let shapeList = [];
let boxNumber = 0;
let createButton = document.getElementById("create-shape");
let shapeSelect = document.getElementById("shape-selector");
let colorSelect = document.getElementById("color-selector");
let grid = document.getElementById("shape-grid");

let resetButton = document.getElementById("reset-grid");
resetButton.onclick = function() {
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].innerHTML = "";
  }
  shapeList = [];
  boxNumber = 0;
  console.log("The Shape Factory has been reset!");
  alert("The Shape Factory has been reset!");
}