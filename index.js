let userInput = prompt(`Choose your favourite one weather:
   1- sunny ☀️
   2- rainy 🌧
   3- cloudy ☁️ 
   4- snowy ❄️ 
   5- clear 🌈`).toLowerCase();
if (userInput === "sunny") {
  document.writeln(`<div class="d-flex align-items-center justify-content-center" style="height: 100vh; width: 100vw; background-image: url(https://media.baamboozle.com/uploads/images/274787/1613570988_140063_url.png); background-repeat: no-repeat; background-size: cover; background-position:center; ">

<div class="card" style="width: 18rem;">
  <img src="./images/sunny.jpg" class="card-img-top" alt="Summer Season">
  <div class="card-body">
    <h5 class="card-title text-center">☀️ Sunny</h5>
    <p class="card-text text-center">A sunny day brings brightness, warmth, and positive energy. It lifts our mood, keeps us active, and makes outdoor activities enjoyable.</p>
  </div>
</div>
    </div>`);
} else if (userInput === "rainy") {
  document.writeln(`<div class="d-flex align-items-center justify-content-center" style="height: 100vh; width: 100vw;
background-image: url(https://img.freepik.com/free-photo/weather-effects-composition_23-2149853295.jpg); background-repeat: no-repeat; background-position: center; background-size: cover;">

        <div class="card" style="width: 18rem;">
            <img src="./images/rainy.jpg" class="card-img-top" alt="Winter Season">
            <div class="card-body">
                <h5 class="card-title text-center">🌧 Rainy</h5>
                <p class="card-text text-center">Rainy weather feels calm and refreshing. The sound of rain relaxes the mind and makes nature look fresh and clean.</p>
            </div>
        </div>
    </div>
`);
} else if (userInput === "cloudy") {
  document.writeln(`<div class="d-flex align-items-center justify-content-center" style="height: 100vh; width: 100vw; background-image: url(https://t4.ftcdn.net/jpg/05/19/21/73/360_F_519217384_tFwN8gAbpr4BKegQPiDcGpFp1m9MYzdf.jpg); background-repeat: no-repeat; background-position: center; background-size: cover;">

        <div class="card" style="width: 18rem;">
            <img src="./images/cloudy.jpg" class="card-img-top" alt="Spring Season">
            <div class="card-body">
                <h5 class="card-title text-center">☁️ Cloudy</h5>
                <p class="card-text text-center">Cloudy days create a peaceful and soft atmosphere. They are perfect for rest, thinking, and quiet moments.</p>
            </div>
        </div>
    </div>`);
} else if (userInput === "snowy") {
  document.writeln(`<div class="d-flex align-items-center justify-content-center" style="height: 100vh; width: 100vw; background-image: url(https://media.istockphoto.com/id/1289449088/photo/branches-covered-with-ice-after-freezing-rain-sparkling-ice-covered-everything-after-ice.jpg?s=612x612&w=0&k=20&c=HBpXbY4mvVDxUowmAibqHYvNqi-wIEU9DmXFxW4Cj98=); background-repeat: no-repeat; background-position: center; background-size: cover; ">

        <div class="card" style="width: 18rem;">
            <img src="./images/snowy.jpg" class="card-img-top" alt="Autumn Season">
            <div class="card-body">
                <h5 class="card-title text-center">❄️ Snowy</h5>
                <p class="card-text text-center">Snowy weather feels magical and cold. It turns everything white and creates cozy and beautiful surroundings.</p>
            </div>
        </div>
    </div>  `);
} else if (userInput === "clear") {
  document.writeln(`<div class="d-flex align-items-center justify-content-center" style="height: 100vh; width: 100vw; background-image: url(https://img.freepik.com/free-photo/photorealistic-rainbow-with-countryside-nature-landscape_23-2151597627.jpg?semt=ais_hybrid&w=740&q=80); background-repeat: no-repeat; background-position: center; background-size: cover;" >

        <div class="card" style="width: 18rem;">
            <img src="./images/rainbow.jpeg" class="card-img-top" alt="Monsoon Season">
            <div class="card-body">
                <h5 class="card-title text-center">🌈 Clear</h5>
                <p class="card-text text-center">Clear weather after rain gives a feeling of hope and happiness. It reminds us that good times come after difficult moments.</p>
            </div>
        </div>
    </div>   `);
}