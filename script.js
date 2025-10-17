function convertTemperature() {
  let temp = parseFloat(document.getElementById("tempInput").value);
  let unit = document.getElementById("unitSelect").value;
  let result = document.getElementById("result");

  if (isNaN(temp)) {
    result.innerHTML = "❗ Please enter a valid number.";
    return;
  }

  let celsius, fahrenheit, kelvin;

  if (unit === "celsius") {
    celsius = temp;
    fahrenheit = (temp * 9) / 5 + 32;
    kelvin = temp + 273.15;
  } else if (unit === "fahrenheit") {
    celsius = ((temp - 32) * 5) / 9;
    fahrenheit = temp;
    kelvin = ((temp - 32) * 5) / 9 + 273.15;
  } else if (unit === "kelvin") {
    celsius = temp - 273.15;
    fahrenheit = ((temp - 273.15) * 9) / 5 + 32;
    kelvin = temp;
  }

  result.innerHTML = `
    🌡️ <strong>${celsius.toFixed(2)} °C</strong> |
    <strong>${fahrenheit.toFixed(2)} °F</strong> |
    <strong>${kelvin.toFixed(2)} K</strong>
  `;
}
