const btn = document.querySelector("#btn");
const inputBox = document.querySelector("#numInp");
const resultPara = document.querySelector("#resultPara");
let product = 0;
let addition = 0;
let isSpy;
let numbers;
const checkSpy = () => {
  let num = inputBox.value.split("");
  numbers = num.map(Number);
  console.log(numbers);
  numbers.reduce((prev, next) => {
    product = prev * next;
    addition = prev + next;

    if (product === addition) {
      isSpy = true;
    } else {
      isSpy = false;
    }
  });
  if (isSpy === true) {
    resultPara.innerText = `${inputBox.value} is a Spy Number!`;
  } else {
    resultPara.innerText = `${inputBox.value} is not a Spy Number.`;
  }
};

btn.addEventListener("click", checkSpy);
