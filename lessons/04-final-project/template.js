// TODO: API Key خودت رو اینجا بذار (از openweathermap.org)
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; // این یک کلید نمونه است

// TODO: انتخاب المنت‌ها
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const weatherCard = document.getElementById('weatherCard');

// المنت‌های نمایش اطلاعات
const cityName = document.getElementById('cityName');
const countryFlag = document.getElementById('countryFlag');
const weatherIcon = document.getElementById('weatherIcon');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('windSpeed');
const visibility = document.getElementById('visibility');

// TODO: تابع دریافت آب و هوا از API
async function getWeatherByCity(city) {
    // URL ساختن
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fa`;
    
    try {
        // TODO: نمایش لودینگ
        
        // TODO: fetch کردن داده
        const response = await fetch(url);
        
        // TODO: بررسی موفقیت‌آمیز بودن
        if (!response.ok) {
            throw new Error('شهر پیدا نشد!');
        }
        
        // TODO: تبدیل به JSON
        const data = await response.json();
        
        // TODO: نمایش اطلاعات
        displayWeather(data);
        
    } catch (err) {
        // TODO: نمایش خطا
        showError(err.message);
    }
}

// TODO: تابع دریافت آب و هوا بر اساس موقعیت جغرافیایی
async function getWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fa`;
    
    try {
        // TODO: مشابه تابع بالا
        
    } catch (err) {
        showError(err.message);
    }
}

// TODO: تابع نمایش اطلاعات آب و هوا
function displayWeather(data) {
    // TODO: پنهان کردن لودینگ و خطا
    
    // TODO: نمایش کارت آب و هوا
    
    // TODO: پر کردن اطلاعات
    // cityName.textContent = data.name;
    // temp.textContent = Math.round(data.main.temp);
    // description.textContent = data.weather[0].description;
    // humidity.textContent = data.main.humidity + '%';
    // windSpeed.textContent = Math.round(data.wind.speed) + ' km/h';
    // visibility.textContent = (data.visibility / 1000).toFixed(1) + ' km';
    
    // TODO: آیکون آب و هوا
    // const iconCode = data.weather[0].main;
    // weatherIcon.textContent = getWeatherIcon(iconCode);
}

// TODO: تابع گرفتن آیکون مناسب
function getWeatherIcon(weatherMain) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️'
    };
    
    return icons[weatherMain] || '🌤️';
}

// TODO: تابع نمایش خطا
function showError(message) {
    // TODO: پنهان کردن لودینگ و کارت
    
    // TODO: نمایش پیام خطا
    // error.textContent = message;
    // error.classList.remove('hidden');
}

// TODO: تابع نمایش لودینگ
function showLoading() {
    // TODO: پنهان کردن کارت و خطا
    
    // TODO: نمایش لودینگ
}

// TODO: تابع دریافت موقعیت کاربر
function getUserLocation() {
    if (navigator.geolocation) {
        showLoading();
        navigator.geolocation.getCurrentPosition(
            position => {
                // TODO: دریافت lat و lon
                // const lat = position.coords.latitude;
                // const lon = position.coords.longitude;
                // getWeatherByCoords(lat, lon);
            },
            error => {
                showError('نتوانستیم موقعیت شما را دریافت کنیم!');
            }
        );
    } else {
        showError('مرورگر شما از Geolocation پشتیبانی نمیکنه!');
    }
}

// TODO: Event Listeners
// دکمه جستجو
searchBtn.addEventListener('click', () => {
    // TODO: دریافت نام شهر از اینپوت
    // const city = searchInput.value.trim();
    
    // TODO: بررسی خالی نبودن
    // if (city) {
    //     getWeatherByCity(city);
    // }
});

// اینتر توی اینپوت
searchInput.addEventListener('keypress', (e) => {
    // TODO: اگه Enter زده شد، جستجو کن
});

// دکمه موقعیت
locationBtn.addEventListener('click', () => {
    // TODO: getUserLocation() رو صدا بزن
});

// نمایش آب و هوای تهران به صورت پیش‌فرض (اختیاری)
// getWeatherByCity('Tehran');

console.log('🌤️ برنامه آب و هوا آماده است!');
console.log('💡 شهری رو جستجو کن تا آب و هواش رو ببینی!');

