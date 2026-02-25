// services/weatherNotificationService.js
import weatherService from './weatherService';
import weChatWorkService from './weChatWorkService';

class WeatherNotificationService {
  constructor() {
    this.weatherService = weatherService;
    this.weChatWorkService = weChatWorkService;
  }

  // 获取天气信息并发送异常天气通知
  async checkAndNotifyAbnormalWeather(city, userId = '@all') {
    try {
      // 获取天气数据 - 在实际应用中应使用真实API
      // 由于没有API密钥，这里使用模拟数据
      const weatherData = weatherService.getMockWeatherData();

      // 分析天气数据，查找异常情况
      const alerts = weatherService.analyzeWeatherData(weatherData);

      if (alerts.length > 0) {
        // 组织异常天气报告
        const report = this.generateWeatherReport(weatherData, alerts);

        // 发送通知给物业管家
        await this.sendWeatherAlert(userId, report, weatherData);

        return {
          success: true,
          alerts: alerts,
          message: `发现 ${alerts.length} 个异常天气情况，已发送通知`
        };
      } else {
        return {
          success: true,
          alerts: [],
          message: '未发现异常天气情况'
        };
      }
    } catch (error) {
      console.error('Error in weather notification:', error);
      throw error;
    }
  }

  // 生成天气报告
  generateWeatherReport(weatherData, alerts) {
    const timestamp = new Date().toLocaleString('zh-CN');

    let report = `🚨 异常天气预警 🚨\n`;
    report += `时间: ${timestamp}\n`;
    report += `地点: ${weatherData.city}\n`;
    report += `当前天气: ${weatherData.condition} ${weatherData.temperature}°C\n\n`;

    report += `⚠️ 异常情况:\n`;
    alerts.forEach((alert, index) => {
      report += `${index + 1}. ${alert}\n`;
    });

    report += `\n请物业管家及时采取相应措施！`;

    return report;
  }

  // 发送天气警报
  async sendWeatherAlert(userId, message, weatherData) {
    // 检查是否在开发模式下使用模拟发送
    if (import.meta.env.DEV) {
      // 在开发环境下使用模拟发送
      return await weChatWorkService.sendMockMessage(userId, message);
    } else {
      // 在生产环境下发送真实消息
      // 注意：在生产环境中需要真实的用户ID和企业微信配置
      return await weChatWorkService.sendTextMessage(userId, message);
    }
  }

  // 获取天气详情用于展示
  async getDetailedWeather(city) {
    try {
      // 使用模拟数据，实际应用中应调用真实的天气API
      return weatherService.getMockWeatherData();
    } catch (error) {
      console.error('Error getting detailed weather:', error);
      // 返回默认数据
      return {
        city: city,
        temperature: '--',
        condition: '获取中...',
        updateTime: new Date().toISOString()
      };
    }
  }

  // 发送图文格式的天气预报（更详细的信息）
  async sendDetailedWeatherReport(userId, weatherData) {
    const articles = [{
      title: `🌤️ ${weatherData.city} 天气预报`,
      description: `当前温度: ${weatherData.temperature}°C\n天气状况: ${weatherData.condition}`,
      url: `http://weather.moji.com/${weatherData.city}`,
      picurl: 'https://example.com/weather-icon.jpg' // 实际应用中使用真实的天气图标
    }];

    // 开发模式下使用模拟发送
    if (import.meta.env.DEV) {
      const report = this.generateWeatherReport(weatherData, []);
      console.log('Detailed weather report:', report);
      return weChatWorkService.sendMockMessage(userId, report);
    } else {
      return await weChatWorkService.sendNewsMessage(userId, articles);
    }
  }
}

export default new WeatherNotificationService();