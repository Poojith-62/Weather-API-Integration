package com.weatherapp.backend.service;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.weatherapp.backend.dto.WeatherResponse;

@Service
public class WeatherService {

    private final RestTemplate restTemplate;

    @Value("${weather.api.key}")
    private String apiKey;

    public WeatherService() {
        this.restTemplate = new RestTemplate();
    }

    @SuppressWarnings("unchecked")
    public WeatherResponse getWeather(String city) {
        String url = "https://api.openweathermap.org/data/2.5/weather?q=" + city + "&appid=" + apiKey + "&units=metric";
        
        try {
            Map<String, Object> response = restTemplate.getForObject(url, Map.class);
            if (response == null) {
                throw new RuntimeException("No response received from Weather API");
            }

            String cityName = (String) response.get("name");
            
            Map<String, Object> sys = (Map<String, Object>) response.get("sys");
            String country = sys != null ? (String) sys.get("country") : "";

            Map<String, Object> main = (Map<String, Object>) response.get("main");
            Double temperature = 0.0;
            Integer humidity = 0;
            if (main != null) {
                Object tempObj = main.get("temp");
                if (tempObj instanceof Number) {
                    temperature = ((Number) tempObj).doubleValue();
                }
                Object humObj = main.get("humidity");
                if (humObj instanceof Number) {
                    humidity = ((Number) humObj).intValue();
                }
            }

            List<Map<String, Object>> weatherList = (List<Map<String, Object>>) response.get("weather");
            String condition = "";
            if (weatherList != null && !weatherList.isEmpty()) {
                condition = (String) weatherList.get(0).get("description");
            }

            Map<String, Object> wind = (Map<String, Object>) response.get("wind");
            Double windSpeed = 0.0;
            if (wind != null) {
                Object speedObj = wind.get("speed");
                if (speedObj instanceof Number) {
                    windSpeed = ((Number) speedObj).doubleValue();
                }
            }

            return new WeatherResponse(cityName, country, temperature, condition, humidity, windSpeed);
        } catch (Exception e) {
            throw new RuntimeException("Error fetching weather data: " + e.getMessage(), e);
        }
    }
}
