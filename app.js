const request = require("request");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const geoToken = "fc48ccc9e7f35829a2670b6ce71b2f91";
const weatherToken = "5d1a86ecf5fb0238e8c8b4b3c57cfced";

rl.question("Enter Country Name: ", (country) => {

  const geoUrl = `https://api.positionstack.com/v1/forward?access_key=${geoToken}&query=${country}`;

  request({ url: geoUrl, json: true }, (error, response) => {

    if (error) {
      console.log("Network Error ❌");
      return;
    }

    if (response.body.error) {
      console.log("Invalid Geocoding Token ❌");
      return;
    }

    if (response.body.data.length === 0) {
      console.log("Country Not Found ❌");
      return;
    }

    const latitude = response.body.data[0].latitude;
    const longitude = response.body.data[0].longitude;

    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${weatherToken}&units=metric`;

    request({ url: weatherUrl, json: true }, (error2, response2) => {

      if (error2) {
        console.log("Network Error ❌");
        return;
      }

      if (response2.body.cod === 401) {
        console.log("Invalid Weather Token ❌");
        return;
      }

      const temperature = response2.body.main.temp;

      console.log("\n========= RESULT =========");
      console.log(`Country: ${country}`);
      console.log(`Temperature: ${temperature} °C`);
      console.log(`Latitude: ${latitude}`);
      console.log(`Longitude: ${longitude}`);

      rl.close();
    });

  });

});