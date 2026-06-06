// This is the function that runs when the button is clicked
function checkResult() {
  // 1. Grab the value the user typed in the input box
  let marks = document.getElementById("marksInput").value;

  // 2. Grab the empty <h3> tag where we will show the result
  let outputBox = document.getElementById("finalMessage");

  // 3. Logic: If the input is empty, tell them to type something
  if (marks == "") {
    outputBox.innerHTML = "Please enter your marks!";
    outputBox.style.color = "black";
  }
  // 4. Logic: If marks are 35 or more (Pass)
  else if (marks >= 35) {
    outputBox.innerHTML = "Congratulations! You PASSED.";
    outputBox.style.color = "green"; // CSS via JavaScript!
  }
  // 5. Logic: If marks are less than 35 (Fail)
  else {
    outputBox.innerHTML = "Sorry, you FAILED. Try again!";
    outputBox.style.color = "red"; // CSS via JavaScript!
  }
}
