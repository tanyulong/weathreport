// stores/weatherAlert.js
import { defineStore } from 'pinia';
import weatherNotificationService from '@/services/weatherNotificationService';

export const useWeatherAlertStore = defineStore('weatherAlert', {
  state: () => ({
    currentWeather: null,
    weatherAlerts: [],
    notificationHistory: [],
    loading: false,
    error: null
  }),

  getters: {
    hasActiveAlerts: (state) => state.weatherAlerts.length > 0,
    latestAlert: (state) => state.weatherAlerts[state.weatherAlerts.length - 1],
    recentNotifications: (state) => state.notificationHistory.slice(-5) // 最近5次通知
  },

  actions: {
    // 获取天气数据并检查异常
    async fetchAndCheckWeather(city) {
      this.loading = true;
      this.error = null;

      try {
        // 获取天气数据
        this.currentWeather = await weatherNotificationService.getDetailedWeather(city);

        // 检查异常天气
        const result = await weatherNotificationService.checkAndNotifyAbnormalWeather(city);

        // 更新警报
        if (result.alerts && result.alerts.length > 0) {
          this.weatherAlerts = [...result.alerts];
        } else {
          this.weatherAlerts = [];
        }

        // 添加到通知历史
        if (result.message) {
          this.notificationHistory.push({
            id: Date.now(),
            timestamp: new Date().toISOString(),
            message: result.message,
            alerts: result.alerts
          });
        }

        return result;
      } catch (error) {
        console.error('Error in fetchAndCheckWeather:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    // 手动触发天气警报通知
    async triggerWeatherAlert(userId = '@all') {
      if (!this.currentWeather) {
        throw new Error('No current weather data available');
      }

      this.loading = true;
      this.error = null;

      try {
        const result = await weatherNotificationService.checkAndNotifyAbnormalWeather(
          this.currentWeather.city,
          userId
        );

        // 更新警报
        if (result.alerts && result.alerts.length > 0) {
          this.weatherAlerts = [...result.alerts];
        }

        // 添加到通知历史
        this.notificationHistory.push({
          id: Date.now(),
          timestamp: new Date().toISOString(),
          message: result.message,
          alerts: result.alerts,
          userId: userId
        });

        return result;
      } catch (error) {
        console.error('Error in triggerWeatherAlert:', error);
        this.error = error.message;
        throw error;
      } finally {
        this.loading = false;
      }
    },

    // 清除当前警报
    clearAlerts() {
      this.weatherAlerts = [];
    },

    // 清除错误
    clearError() {
      this.error = null;
    },

    // 添加自定义天气警报（用于测试或特殊情况）
    addCustomAlert(alertMessage) {
      this.weatherAlerts.push({
        id: Date.now(),
        message: alertMessage,
        timestamp: new Date().toISOString()
      });
    }
  }
});