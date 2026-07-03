const formElement = document.querySelector("form");
const searchElement = document.querySelector("input");

const message1 = document.querySelector("#message-1");
const message2 = document.querySelector("#message-2");

formElement.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = searchElement.value;
  message1.textContent = "Loading...";
  fetch(`http://localhost:3000/weather?address=${location}`)
    .then((res) => {
      const data = res.json();
      return data;
    })
    .then((data) => {
      if (data.error) {
        return (message1.textContent = data.error);
      }
      message1.textContent = `Location: ${data.location}`;
      message2.textContent = `Temperature (Farhenheit) = ${data.temperature}`;
    });
});
