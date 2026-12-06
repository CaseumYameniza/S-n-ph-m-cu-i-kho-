const API_KEY = "30f3b5a06329606096812c293a540544"

function getLocation() {
    if (!navigator.geolocation) {
        showError("Trình duyệt không hỗ trợ định vị");
        return;
      }
      navigator.geolocation.getCurrentPosition(onSuccess, onError);
}

async function onSuccess(position) {
      const { latitude, longitude } = position.coords;
      const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric&lang=vi`;

      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`Lỗi HTTP ${res.status}`);
        const data = await res.json();
        console.log(data);
        render(data);
      } catch (err) {
        showError("Không lấy được dữ liệu thời tiết");
        console.error(err);
      }
    }

    function onError(err) {
      const messages = {
        1: "Bạn đã từ chối quyền truy cập vị trí",
        2: "Không xác định được vị trí",
        3: "Hết thời gian chờ định vị"
      };
      showError(messages[err.code] || "Lỗi định vị");
    }

    function render(data) {
      document.getElementById("city").textContent = `${data.name}, ${data.sys.country}`;
      document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
      document.getElementById("temp").textContent = `${data.main.temp}°C`;
      document.getElementById("humidity").textContent = `Độ ẩm: ${data.main.humidity}%`;
    }

    function showError(msg) {
      document.getElementById("city").textContent = msg;
    }
    getLocation();
