const problems = [
  {
    title: "Two Sum",
    description: "Given an array of numbers, return indices of two numbers that add up to a target."
  },
  {
    title: "Reverse String",
    description: "Write a function that reverses a string."
  }
];

function loadProblem(index) {
  document.getElementById("title").textContent = problems[index].title;
  document.getElementById("description").textContent = problems[index].description;
  document.getElementById("code").value = "";
  document.getElementById("output").textContent = "";
}

function runCode() {
  const code = document.getElementById("code").value;
  const output = document.getElementById("output");

  try {
    const result = eval(code);
    output.textContent = result !== undefined ? result : "Code executed successfully.";
  } catch (err) {
    output.textContent = err;
  }
}
