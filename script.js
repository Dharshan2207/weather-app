// http://api.weatherapi.com/v1/current.json?key=18d959bac23849f4aed83655251608&q=Madurai&aqi=no


const temperatureField = document.querySelector(".temp");
const locationField = document.querySelector(".time_location p");
const dateField = document.querySelector(".time_location span");
const conditionField = document.querySelector(".condition p");
const searchAreaField = document.querySelector(".search-area");
const form = document.querySelector('form');


form.addEventListener('submit', searchForLocation)




const fetchResults = async (targetLocation) => {
    let url = `http://api.weatherapi.com/v1/current.json?key=18d959bac23849f4aed83655251608&q=${targetLocation}&aqi=no`;

    const response = await fetch(url)

    const data = await response.json();

    console.log(data)
    let locationName = data.location.name;
    let time = data.location.localtime;
    let condition = data.current.condition.text;
    let conditionIcon = data.current.condition.icon;
    let celcius = data.current.temp_c;

    console.log(celcius)
    console.log(time)
    console.log(condition)
    console.log(locationName);

    updateDetails(celcius, locationName, time, condition, conditionIcon);

}


function updateDetails(temp, locationName, time, condition, conditionIcon){
    temperatureField.innerHTML = `<p>${temp}</p>`;
    locationField.innerHTML = `<p>${locationName}</p>`;
    dateField.innerHTML = `<span>${time}</span>`;
    conditionField.innerHTML = `<p>${condition}</p>`;

}



function searchForLocation(e){
    e.preventDefault();

    const target = searchAreaField.value;

    fetchResults(target)
}
