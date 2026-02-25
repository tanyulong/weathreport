// services/weatherService.js
import axios from 'axios';

class WeatherService {
  constructor() {
    // 墨迹天气 API 配置
    this.baseUrl = 'https://api.moji.com';
    this.appKey = import.meta.env.VITE_MOJI_WEATHER_KEY || ''; // 需要在环境变量中配置
  }

  // 获取城市天气信息
  async getWeatherByCity(city) {
    try {
      // 注意：这里的 API 路径和参数是示例，实际的墨迹天气 API 可能不同
      // 实际使用时请参考墨迹天气官方 API 文档
      const response = await axios.get(`${this.baseUrl}/weather/query`, {
        params: {
          city: city,
          key: this.appKey
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching weather data:', error);
      throw error;
    }
  }

  // 获取IP定位的天气信息
  async getWeatherByIP() {
    try {
      const response = await axios.get(`${this.baseUrl}/weather/current`, {
        params: {
          key: this.appKey
        }
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching weather by IP:', error);
      throw error;
    }
  }

  // 解析天气数据，识别异常天气
  analyzeWeatherData(weatherData) {
    const alerts = [];

    // 示例：检测异常天气条件
    if (weatherData.temperature && Math.abs(weatherData.temperature) > 40) {
      alerts.push(`温度异常: 当前温度${weatherData.temperature}°C，请注意防寒/防暑`);
    }

    if (weatherData.wind && weatherData.wind.speed > 17) { // 风力超过8级
      alerts.push(`大风预警: 当前风速${weatherData.wind.speed}m/s，风力${weatherData.wind.level}级`);
    }

    if (weatherData.rain && weatherData.rain.hour > 50) { // 1小时降雨量超过50mm
      alerts.push(`暴雨预警: 1小时降雨量${weatherData.rain.hour}mm，请注意防汛`);
    }

    if (weatherData.pm25 && weatherData.pm25 > 150) {
      alerts.push(`空气污染: PM2.5指数${weatherData.pm25}，建议减少户外活动`);
    }

    // 根据湿度判断
    if (weatherData.humidity && (weatherData.humidity < 20 || weatherData.humidity > 80)) {
      const alertLevel = weatherData.humidity < 20 ? '极度干燥' : '湿度过高';
      alerts.push(`湿度异常: ${alertLevel}，湿度${weatherData.humidity}%`);
    }

    return alerts;
  }

  // 模拟数据用于演示（因为没有真实的墨迹天气API密钥）
  getMockWeatherData() {
    return {
      city: "北京",
      temperature: 35,
      condition: "晴",
      wind: { speed: 10, level: 5, direction: "北风" },
      rain: { hour: 20, day: 30 },
      humidity: 85,
      pm25: 180,
      updateTime: new Date().toISOString()
    };
  }
}

export default new WeatherService();