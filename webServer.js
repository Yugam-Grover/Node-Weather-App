const path = require("path");
const express = require("express");
const hbs = require("hbs");
const geoCodeRequest = require("./utils/geocode");
const forecast = require("./utils/forecast");

const app = express();

const srcDirectoryPath = path.join(__dirname, "./public");
const viewsPath = path.join(__dirname, "./templates/views");
const partialsPath = path.join(__dirname, "./templates/partials");

app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);

app.use(express.static(srcDirectoryPath));

app.get("", (req, res) => {
  res.render("index", {
    title: "Weather App",
    name: "Yugam Grover",
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    title: "About Me",
    name: "Yugam Grover",
    message: "Hi, I am Yugam. A Fullstack Developer!",
  });
});

app.get("/help", (req, res) => {
  res.render("help", {
    title: "Help",
    name: "Yugam Grover",
    message: "This is a help message.",
  });
});

app.get("/weather", (req, res) => {
  if (!req.query.address) {
    return res.send({
      error: "Please provide the address.",
    });
  }
  geoCodeRequest(req.query.address, (error, { lat, lon, place } = {}) => {
    if (error) {
      return res.send({ error });
    }
    forecast(lat, lon, (error, forecastData) => {
      if (error) {
        return res.send({ error });
      }
      res.send({
        temperature: forecastData,
        location: place,
      });
    });
  });
});

app.get("/help/{*splat}", (req, res) => {
  res.render("404", {
    title: "404",
    name: "Yugam Grover",
    message: "Help article not found.",
  });
});

app.get("{*splat}", (req, res) => {
  res.render("404", {
    title: "404",
    name: "Yugam Grover",
    message: "Page not found.",
  });
});

app.listen(3000, () => {
  console.log("Server is up and running on port 3000.");
});
