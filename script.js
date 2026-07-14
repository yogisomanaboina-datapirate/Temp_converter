function convertToCelcius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}
function convertToFahrenheit(celcius) {
  return (celcius * 9) / 5 + 32;
}

function convertTemperature(value, unit) {
  if (unit === "C") {
    return convertToFahrenheit(value);
  }
  if (unit === "F") {
    return convertToCelcius(value);
  }
}

console.log(converttemperature(100, "C"));
console.log(converttemperature(32, "F"));
console.log(converttemperature(0, "C"));
console.log(converttemperature(212, "F"));
