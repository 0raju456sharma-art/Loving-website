// script.js

function checkKiddo(answer) {
  if (answer === 'yes') {
    document.getElementById('question1').style.display = 'none';
    window.location.href = 'love.html';  // Redirect to the second page
  } else {
    alert("Try again");
  }
}

function checkKiss(answer) {
  if (answer === 'yes') {
    document.getElementById('kissMessage').style.display = 'block';
  } else {
    alert("Try again");
  }
}


