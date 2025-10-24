const botones = document.querySelectorAll(".nav-btn");
const pantalla = document.getElementById("pantalla");

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    botones.forEach(b => b.classList.remove("active"));
    boton.classList.add("active");

    const figura = boton.dataset.figura;
    mostrarFormulario(figura);
  });
});

function mostrarFormulario(figura) {
  let html = "";
  switch (figura) {
    case "triangulo":
      html = `
        <h2>Triángulo</h2>
        <img src="img/triangulo.jpg" alt="Triángulo">
        <input type="number" id="base" placeholder="Base">
        <input type="number" id="altura" placeholder="Altura">
        <input type="number" id="lado1" placeholder="Lado 1">
        <input type="number" id="lado2" placeholder="Lado 2">
        <input type="number" id="lado3" placeholder="Lado 3">
        <button class="calcular">Calcular</button>
        <div class="resultado"></div>
      `;
      break;

    case "cuadrado":
      html = `
        <h2>Cuadrado</h2>
        <img src="img/cuadrado.png" alt="Cuadrado">
        <input type="number" id="lado" placeholder="Lado">
        <button class="calcular">Calcular</button>
        <div class="resultado"></div>
      `;
      break;

    case "circulo":
      html = `
        <h2>Círculo</h2>
        <img src="img/circulo.png" alt="Círculo">
        <input type="number" id="radio" placeholder="Radio">
        <button class="calcular">Calcular</button>
        <div class="resultado"></div>
      `;
      break;

    case "cubo":
      html = `
        <h2>Cubo</h2>
        <img src="img/cubo.png" alt="Cubo">
        <input type="number" id="lado" placeholder="Lado">
        <button class="calcular">Calcular</button>
        <div class="resultado"></div>
      `;
      break;

    case "esfera":
      html = `
        <h2>Esfera</h2>
        <img src="img/esfera.png" alt="Esfera">
        <input type="number" id="radio" placeholder="Radio">
        <button class="calcular">Calcular</button>
        <div class="resultado"></div>
      `;
      break;

    case "cilindro":
      html = `
        <h2>Cilindro</h2>
        <img src="img/cilindro.png" alt="Cilindro">
        <input type="number" id="radio" placeholder="Radio">
        <input type="number" id="altura" placeholder="Altura">
        <button class="calcular">Calcular</button>
        <div class="resultado"></div>
      `;
      break;
  }

  pantalla.innerHTML = html;

  const botonCalcular = document.querySelector(".calcular");
  botonCalcular.addEventListener("click", () => calcular(figura));
}

function calcular(figura) {
  const resultado = document.querySelector(".resultado");

  switch (figura) {
    case "triangulo": {
      const base = parseFloat(document.getElementById("base").value);
      const altura = parseFloat(document.getElementById("altura").value);
      const lado1 = parseFloat(document.getElementById("lado1").value);
      const lado2 = parseFloat(document.getElementById("lado2").value);
      const lado3 = parseFloat(document.getElementById("lado3").value);

      if ([base, altura, lado1, lado2, lado3].some(isNaN) || base <= 0 || altura <= 0) {
        resultado.textContent = "Ingresa valores válidos y positivos.";
        return;
      }

      const area = (base * altura) / 2;
      const perimetro = lado1 + lado2 + lado3;
      resultado.textContent = `Área: ${area.toFixed(2)} u² | Perímetro: ${perimetro.toFixed(2)} u`;
      break;
    }

    case "cuadrado": {
      const lado = parseFloat(document.getElementById("lado").value);
      if (isNaN(lado) || lado <= 0) {
        resultado.textContent = "Ingresa un valor válido.";
        return;
      }
      const area = lado ** 2;
      const perimetro = 4 * lado;
      resultado.textContent = `Área: ${area.toFixed(2)} u² | Perímetro: ${perimetro.toFixed(2)} u`;
      break;
    }

    case "circulo": {
      const radio = parseFloat(document.getElementById("radio").value);
      if (isNaN(radio) || radio <= 0) {
        resultado.textContent = "Ingresa un valor válido.";
        return;
      }
      const area = Math.PI * radio ** 2;
      const perimetro = 2 * Math.PI * radio;
      resultado.textContent = `Área: ${area.toFixed(2)} u² | Perímetro: ${perimetro.toFixed(2)} u`;
      break;
    }

    case "cubo": {
      const lado = parseFloat(document.getElementById("lado").value);
      if (isNaN(lado) || lado <= 0) {
        resultado.textContent = "Ingresa un valor válido.";
        return;
      }
      const area = 6 * lado ** 2;
      const volumen = lado ** 3;
      resultado.textContent = `Área: ${area.toFixed(2)} u² | Volumen: ${volumen.toFixed(2)} u³`;
      break;
    }

    case "esfera": {
      const radio = parseFloat(document.getElementById("radio").value);
      if (isNaN(radio) || radio <= 0) {
        resultado.textContent = "Ingresa un valor válido.";
        return;
      }
      const area = 4 * Math.PI * radio ** 2;
      const volumen = (4 / 3) * Math.PI * radio ** 3;
      resultado.textContent = `Área: ${area.toFixed(2)} u² | Volumen: ${volumen.toFixed(2)} u³`;
      break;
    }

    case "cilindro": {
      const radio = parseFloat(document.getElementById("radio").value);
      const altura = parseFloat(document.getElementById("altura").value);
      if (isNaN(radio) || isNaN(altura) || radio <= 0 || altura <= 0) {
        resultado.textContent = "Ingresa valores válidos.";
        return;
      }
      const area = 2 * Math.PI * radio * (radio + altura);
      const volumen = Math.PI * radio ** 2 * altura;
      resultado.textContent = `Área: ${area.toFixed(2)} u² | Volumen: ${volumen.toFixed(2)} u³`;
      break;
    }
  }

  resultado.classList.remove("animar");
  void resultado.offsetWidth; 
  resultado.classList.add("animar");
}

const style = document.createElement("style");
style.innerHTML = `
  .animar {
    animation: pop 0.4s ease;
  }
  @keyframes pop {
    from { transform: scale(0.8); opacity: 0.5; }
    to { transform: scale(1); opacity: 1; }
  }
`;
document.head.appendChild(style);
