let display = document.getElementById("display");
let hiddenDisplay = document.getElementById("hiddenDisplay");
let num1 = "";
let num2 = "";
let operacion = "";
let esperandoSegundoNumero = false;

// Crear un span animado para cada carácter
function appendCharToDisplay(char) {
  let span = document.createElement("span");
  span.textContent = char;
  span.classList.add("pulse");
  display.appendChild(span);

  // Quitar la animación después de una vez
  setTimeout(() => {
    span.classList.remove("pulse");
  }, 300);
}

// Agregar número
function addChar(char) {
  if (!esperandoSegundoNumero) {
    num1 += char;
    hiddenDisplay.value = num1;
    display.textContent = ""; // limpiar display
    for (let c of num1) appendCharToDisplay(c);
  } else {
    num2 += char;
    document.getElementById("num2").value = num2;
    display.textContent = "";
    for (let c of (num1 + " " + getSymbol(operacion) + " " + num2)) {
      appendCharToDisplay(c);
    }
  }
}

// Seleccionar operación
function setOperacion(op) {
  if (num1 === "") return;
  operacion = op;
  esperandoSegundoNumero = true;
  document.getElementById("operacion").value = operacion;
  display.textContent = "";
  for (let c of (num1 + " " + getSymbol(operacion))) {
    appendCharToDisplay(c);
  }
}

// Limpiar pantalla
function clearDisplay() {
  num1 = "";
  num2 = "";
  operacion = "";
  esperandoSegundoNumero = false;
  display.textContent = "";
  hiddenDisplay.value = "";
  document.getElementById("num2").value = "";
  document.getElementById("operacion").value = "";
}

// Convertir nombre de operación en símbolo
function getSymbol(op) {
  switch(op) {
    case "suma": return "+";
    case "resta": return "-";
    case "multiplicacion": return "×";
    case "division": return "÷";
    default: return "";
  }
}
