function calculate() {
      const s1 = Number(document.getElementById("s1").value);
      const s2 = Number(document.getElementById("s2").value);
      const s3 = Number(document.getElementById("s3").value);
      const s4 = Number(document.getElementById("s4").value);
      const s5 = Number(document.getElementById("s5").value);
      const s6 = Number(document.getElementById("s6").value);
      const s7 = Number(document.getElementById("s7").value);
      const s8 = Number(document.getElementById("s8").value);

      const total = s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8;

      const result = document.getElementById("result");

      if (total < 400) {
        result.textContent = "Total: " + total + " → Fail";
        result.style.color = "red";
      } else if (total < 500) {
        result.textContent = "Total: " + total + " → Third Division";
        result.style.color = "black";
      } else if (total < 600) {
        result.textContent = "Total: " + total + " → Second Division";
        result.style.color = "black";
      } else if (total < 700) {
        result.textContent = "Total: " + total + " → First Division";
        result.style.color = "black";
      } else {
        result.textContent = "Total: " + total + " → Distinction";
        result.style.color = "green";
      }
    }
  
function calculate() {

    let total =
        Number(document.getElementById("s1").value) +
        Number(document.getElementById("s2").value) +
        Number(document.getElementById("s3").value) +
        Number(document.getElementById("s4").value) +
        Number(document.getElementById("s5").value) +
        Number(document.getElementById("s6").value) +
        Number(document.getElementById("s7").value) +
        Number(document.getElementById("s8").value);

    let result = document.getElementById("result");

    if (total > 700) {
        result.innerHTML = "Total Marks = " + total + "<br>Distinction";
        result.style.color = "green";
    }

    else if (total > 600) {
        result.innerHTML = "Total Marks = " + total + "<br>First Division";
        result.style.color = "black";
    }

    else if (total >= 500) {
        result.innerHTML = "Total Marks = " + total + "<br>Second Division";
        result.style.color = "black";
    }

    else if (total >= 400) {
        result.innerHTML = "Total Marks = " + total + "<br>Third Division";
        result.style.color = "black";
    }

    else {
        result.innerHTML = "Total Marks = " + total + "<br>Fail";
        result.style.color = "red";
    }
}