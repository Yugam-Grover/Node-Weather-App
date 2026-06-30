const request = require("request");

// const API_KEY = process.env.WEATHER_API_KEY;
const forecast = (lat, lon, callback) => {
  const weatherUrl = `https://api.pirateweather.net/forecast/09Nvi95FmEmM4vAkMkqUaKLdqKyCsrF0/${lat},${lon}`;

  request({ url: weatherUrl, json: true }, (err, { body }) => {
    const { temperature } = body.currently;
    if (err) {
      callback("Unable to interact with the weather API", undefined);
    } else if (body.detail) {
      callback("Unable to find Location. Try another Search!", undefined);
    } else {
      callback(undefined, temperature);
    }
  });
};

module.exports = forecast;
