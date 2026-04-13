function calcularEnvio() {
  const weight = parseFloat(document.getElementById("weight").value);
  const isInternational = document.getElementById("isInternational").value === "true";
  const isUrgent = document.getElementById("isUrgent").value === "true";

  let shippingType = "standard";
  let extraCost = "no aplicado";

  if (weight > 10) {
    extraCost = "aplicado";
  }

  if (isInternational) {
    shippingType = "internaional";
  }

  let resultText = `
    Tipo de envio: ${shippingType} <br>
    Costo extra: ${extraCost}
  `;

  if (isUrgent) {
    resultText += `<br><span class="priority">entrega urgente</span>`;
  }

  document.getElementById("resultado").innerHTML = resultText;
}