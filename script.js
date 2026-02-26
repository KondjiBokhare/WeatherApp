const temp = document.querySelector(".temp");
const city = document.querySelector("#citySelect");

const getCities = async () => {
  const res = await fetch("citydata.json").catch((err) => {
    console.log(err);
  });
  const cityData = await res.json();
  cityData.map((c) => {
    const option = document.createElement("option");
    option.value = c.city;
    option.innerHTML = c.city;
    city.appendChild(option);
  });
};
getCities();

const getWeather = async (cityName) => {
  res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=7cdc47ff5b98c608f2f6ca71968cd206`,
  ).catch((err) => {
    console.log(err);
  });
  const data = await res.json();
  temp.innerHTML = (data.main.temp - 273.15).toFixed(2) + "°C";
  console.log(temp.innerHTML);
};

city.addEventListener("change", () => {
  getWeather(city.value);
});
