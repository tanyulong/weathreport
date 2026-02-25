<template>
  <div class="weather-container">
    <h1>气象监测与异常提醒</h1>

    <div class="weather-controls">
      <div class="input-group">
        <label for="city">选择城市:</label>
        <input
          id="city"
          v-model="city"
          type="text"
          placeholder="输入城市名称"
          @keyup.enter="fetchWeatherData"
        />
        <button @click="fetchWeatherData" :disabled="loading" class="btn btn-primary">
          <span v-if="!loading">查询天气</span>
          <span v-else>加载中...</span>
        </button>
      </div>

      <div class="input-group">
        <label for="userId">接收人ID (企业微信):</label>
        <input
          id="userId"
          v-model="userId"
          type="text"
          placeholder="输入接收人ID (@all 表示所有人)"
        />
      </div>

      <button
        @click="checkAndNotifyAbnormalWeather"
        :disabled="loading || !currentWeather"
        class="btn btn-warning"
      >
        <span v-if="!loading">检查异常并推送提醒</span>
        <span v-else>处理中...</span>
      </button>
    </div>

    <div v-if="loading" class="loading">正在获取天气数据...</div>

    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="currentWeather" class="weather-display">
      <h2>{{ currentWeather.city }} 当前天气</h2>

      <div class="weather-summary">
        <div class="weather-item">
          <span class="label">温度:</span>
          <span class="value">{{ currentWeather.temperature }}°C</span>
        </div>
        <div class="weather-item">
          <span class="label">天气:</span>
          <span class="value">{{ currentWeather.condition }}</span>
        </div>
        <div class="weather-item" v-if="currentWeather.wind">
          <span class="label">风力:</span>
          <span class="value">{{ currentWeather.wind.speed }}m/s ({{ currentWeather.wind.level }}级)</span>
        </div>
        <div class="weather-item" v-if="currentWeather.humidity">
          <span class="label">湿度:</span>
          <span class="value">{{ currentWeather.humidity }}%</span>
        </div>
        <div class="weather-item" v-if="currentWeather.pm25">
          <span class="label">PM2.5:</span>
          <span class="value">{{ currentWeather.pm25 }}</span>
        </div>
      </div>

      <div v-if="abnormalAlerts.length > 0" class="abnormal-alerts">
        <h3>⚠️ 异常天气提醒</h3>
        <ul>
          <li v-for="(alert, index) in abnormalAlerts" :key="index" class="alert-item">
            {{ alert }}
          </li>
        </ul>

        <div v-if="notificationResult" class="notification-result">
          <h4>通知结果:</h4>
          <p>{{ notificationResult.message }}</p>
        </div>
      </div>

      <div v-else class="no-abnormal">
        <p>✅ 当前天气正常，无异常情况</p>
      </div>
    </div>

    <div class="weather-tips" v-if="currentWeather">
      <h3>天气小贴士</h3>
      <ul>
        <li v-if="currentWeather.temperature > 35">🌡️ 高温预警：注意防暑降温，多补充水分</li>
        <li v-if="currentWeather.temperature < 0">❄️ 低温提醒：注意保暖，防止冻伤</li>
        <li v-if="currentWeather.wind && currentWeather.wind.speed > 10">💨 大风警告：注意高空坠物，远离广告牌</li>
        <li v-if="currentWeather.humidity > 80">💧 高湿环境：注意通风除湿，预防霉菌滋生</li>
        <li v-if="currentWeather.pm25 > 150">🌫️ 雾霾天气：建议佩戴口罩，减少外出</li>
      </ul>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import weatherNotificationService from '@/services/weatherNotificationService';

export default {
  name: 'WeatherView',
  setup() {
    const city = ref('北京');
    const userId = ref('@all'); // 默认发送给所有人
    const currentWeather = ref(null);
    const abnormalAlerts = ref([]);
    const loading = ref(false);
    const error = ref('');
    const notificationResult = ref(null);

    // 获取天气数据
    const fetchWeatherData = async () => {
      if (!city.value.trim()) {
        error.value = '请输入城市名称';
        return;
      }

      loading.value = true;
      error.value = '';

      try {
        // 实际应用中会调用真实的API，这里是使用模拟数据
        currentWeather.value = await weatherNotificationService.getDetailedWeather(city.value);

        // 分析天气数据，检测异常
        const mockWeatherData = {
          ...currentWeather.value,
          wind: { speed: 10, level: 5 },
          humidity: 85,
          pm25: 180
        };

        abnormalAlerts.value = weatherNotificationService.weatherService.analyzeWeatherData(mockWeatherData);
      } catch (err) {
        console.error('Error fetching weather:', err);
        error.value = err.message || '获取天气信息失败';
      } finally {
        loading.value = false;
      }
    };

    // 检查异常并推送提醒
    const checkAndNotifyAbnormalWeather = async () => {
      if (!currentWeather.value) {
        error.value = '请先获取天气数据';
        return;
      }

      if (!userId.value.trim()) {
        error.value = '请输入接收人ID';
        return;
      }

      loading.value = true;
      error.value = '';

      try {
        const result = await weatherNotificationService.checkAndNotifyAbnormalWeather(
          city.value,
          userId.value
        );

        notificationResult.value = result;

        // 重新分析一次以确保显示最新结果
        const mockWeatherData = {
          ...currentWeather.value,
          wind: { speed: 10, level: 5 },
          humidity: 85,
          pm25: 180
        };

        abnormalAlerts.value = weatherNotificationService.weatherService.analyzeWeatherData(mockWeatherData);
      } catch (err) {
        console.error('Error checking and notifying weather:', err);
        error.value = err.message || '检查天气异常并推送失败';
      } finally {
        loading.value = false;
      }
    };

    // 初始化加载默认城市天气
    onMounted(() => {
      fetchWeatherData();
    });

    return {
      city,
      userId,
      currentWeather,
      abnormalAlerts,
      loading,
      error,
      notificationResult,
      fetchWeatherData,
      checkAndNotifyAbnormalWeather
    };
  }
};
</script>

<style scoped>
.weather-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.weather-controls {
  background: var(--color-background-soft);
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: var(--shadow);
}

.input-group {
  margin-bottom: 1rem;
}

.input-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.input-group input {
  width: 100%;
  max-width: 300px;
  padding: 0.5rem;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  margin-right: 0.5rem;
}

.input-group button {
  margin-top: 0.5rem;
}

.weather-display {
  background: var(--color-background-soft);
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  box-shadow: var(--shadow);
}

.weather-summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 1.5rem 0;
}

.weather-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--color-border);
}

.label {
  font-weight: 500;
  color: var(--color-text);
}

.value {
  color: var(--color-brand);
  font-weight: 600;
}

.abnormal-alerts {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 4px;
}

.alert-item {
  background: #f8d7da;
  color: #721c24;
  padding: 0.5rem;
  margin: 0.5rem 0;
  border-radius: 4px;
  border-left: 4px solid #dc3545;
}

.no-abnormal {
  text-align: center;
  padding: 1rem;
  background: #d4edda;
  color: #155724;
  border-radius: 4px;
  border: 1px solid #c3e6cb;
}

.notification-result {
  margin-top: 1rem;
  padding: 0.5rem;
  background: #cce5ff;
  border: 1px solid #b8daff;
  border-radius: 4px;
}

.weather-tips {
  background: var(--color-background-soft);
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: var(--shadow);
}

.weather-tips ul {
  padding-left: 1.5rem;
}

.weather-tips li {
  margin-bottom: 0.5rem;
  padding: 0.25rem 0;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: var(--color-text-light);
}

.error {
  color: #e74c3c;
  text-align: center;
  margin: 1rem 0;
  padding: 0.5rem;
  background: rgba(231, 76, 60, 0.1);
  border-radius: 4px;
}

.btn {
  padding: 0.5rem 1rem;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s;
  margin-right: 0.5rem;
}

.btn-primary {
  background: var(--color-brand);
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: var(--color-brand-hover);
}

.btn-warning {
  background: #ffc107;
  color: #212529;
}

.btn-warning:hover:not(:disabled) {
  opacity: 0.9;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>