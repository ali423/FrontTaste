// API Key (این یک کلید نمونه است - بهتره خودت یکی بگیری!)
const API_KEY = 'bd5e378503939ddaee76f12ad7a97608';

// انتخاب المنت‌ها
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
const tempMax = document.getElementById('tempMax');
const tempMin = document.getElementById('tempMin');
const feelsLike = document.getElementById('feelsLike');

// دریافت آب و هوا بر اساس نام شهر
async function getWeatherByCity(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=fa`;
    
    try {
        showLoading();
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('شهر پیدا نشد! لطفا نام شهر را به انگلیسی وارد کنید.');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (err) {
        showError(err.message);
    }
}

// دریافت آب و هوا بر اساس موقعیت جغرافیایی
async function getWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=fa`;
    
    try {
        showLoading();
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('خطا در دریافت اطلاعات!');
        }
        
        const data = await response.json();
        displayWeather(data);
        
    } catch (err) {
        showError(err.message);
    }
}

// نمایش اطلاعات آب و هوا
function displayWeather(data) {
    // پنهان کردن لودینگ و خطا
    loading.classList.add('hidden');
    error.classList.add('hidden');
    
    // نمایش کارت آب و هوا
    weatherCard.classList.remove('hidden');
    
    // پر کردن اطلاعات
    cityName.textContent = data.name;
    countryFlag.textContent = getFlagEmoji(data.sys.country);
    temp.textContent = Math.round(data.main.temp);
    description.textContent = data.weather[0].description;
    humidity.textContent = data.main.humidity + '%';
    windSpeed.textContent = Math.round(data.wind.speed * 3.6) + ' km/h';
    visibility.textContent = (data.visibility / 1000).toFixed(1) + ' km';
    tempMax.textContent = Math.round(data.main.temp_max);
    tempMin.textContent = Math.round(data.main.temp_min);
    feelsLike.textContent = Math.round(data.main.feels_like);
    
    // آیکون آب و هوا
    const iconCode = data.weather[0].main;
    weatherIcon.textContent = getWeatherIcon(iconCode);
    
    console.log('✅ اطلاعات آب و هوا دریافت شد:', data);
}

// گرفتن آیکون مناسب
function getWeatherIcon(weatherMain) {
    const icons = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️',
        'Haze': '🌫️',
        'Dust': '🌪️',
        'Sand': '🌪️',
        'Ash': '🌋',
        'Squall': '💨',
        'Tornado': '🌪️'
    };
    
    return icons[weatherMain] || '🌤️';
}

// گرفتن emoji پرچم کشور
function getFlagEmoji(countryCode) {
    const codePoints = countryCode
        .toUpperCase()
        .split('')
        .map(char => 127397 + char.charCodeAt());
    return String.fromCodePoint(...codePoints);
}

// نمایش خطا
function showError(message) {
    loading.classList.add('hidden');
    weatherCard.classList.add('hidden');
    
    error.textContent = '❌ ' + message;
    error.classList.remove('hidden');
    
    // خطا رو بعد از 5 ثانیه پنهان کن
    setTimeout(() => {
        error.classList.add('hidden');
    }, 5000);
}

// نمایش لودینگ
function showLoading() {
    weatherCard.classList.add('hidden');
    error.classList.add('hidden');
    loading.classList.remove('hidden');
}

// دریافت موقعیت کاربر
function getUserLocation() {
    if (navigator.geolocation) {
        showLoading();
        
        navigator.geolocation.getCurrentPosition(
            position => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                getWeatherByCoords(lat, lon);
            },
            err => {
                showError('نتوانستیم موقعیت شما را دریافت کنیم! لطفا دسترسی موقعیت را فعال کنید.');
            }
        );
    } else {
        showError('مرورگر شما از Geolocation پشتیبانی نمیکند!');
    }
}

// Event Listeners

// دکمه جستجو
searchBtn.addEventListener('click', () => {
    const city = searchInput.value.trim();
    
    if (city) {
        getWeatherByCity(city);
    } else {
        showError('لطفا نام شهر را وارد کنید!');
    }
});

// اینتر توی اینپوت
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// دکمه موقعیت
locationBtn.addEventListener('click', getUserLocation);

// نمایش آب و هوای تهران به صورت پیش‌فرض
getWeatherByCity('Tehran');

// پیام‌های کنسول
console.log('🌤️ برنامه آب و هوا آماده است!');
console.log('💡 شهرهایی که میتونی جستجو کنی:');
console.log('  - Tehran, London, Paris, New York, Tokyo, Dubai, Istanbul');
console.log('📍 یا از دکمه موقعیت فعلی استفاده کن!');

