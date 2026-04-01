 async function getWeather() {
            const city = document.getElementById("city").value;

            const url = `http://api.worldweatheronline.com/premium/v1/weather.ashx?key=f5350f177250424fa3660732260104&q=${city}&format=json&num_of_days=1&aqi=yes`;

            try {
                const res = await fetch(url);
                const data = await res.json();

                const current = data.data.current_condition[0];

                document.getElementById("location").innerText = city;
                document.getElementById("temp").innerText = "Temp: " + current.temp_C + "°C";
                document.getElementById("desc").innerText = current.weatherDesc[0].value;
                document.getElementById("feels").innerText = current.FeelsLikeC + "°C";
                document.getElementById("humidity").innerText = current.humidity + "%";
                document.getElementById("wind").innerText = current.windspeedKmph + " km/h";

            } catch (e) {
                alert("Error fetching weather");
            }
        }



// Contact form handling (client-side demo)
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if(!name || !email || !message){
    alert('Please fill all fields');
    return;
  }

  // Open user's mail client with prefilled content (no backend required)
  const subject = encodeURIComponent('New Contact Message from ' + name);
  const body = encodeURIComponent(`Name: ${name}
Email: ${email}

Message:
// ${message}`);
//   window.location.href = `mailto:globadigital111@gmail.com?subject=${subject}&body=${body}`;

  // Show success message
  document.getElementById('successMsg').style.display = 'block';

  // Reset form
  document.getElementById('contactForm').reset();
});