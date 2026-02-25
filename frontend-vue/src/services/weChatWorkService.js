// services/wechatWorkService.js
import axios from 'axios';

class WeChatWorkService {
  constructor() {
    // 企业微信配置
    this.corpId = import.meta.env.VITE_WECHAT_WORK_CORP_ID || '';
    this.agentSecret = import.meta.env.VITE_WECHAT_WORK_AGENT_SECRET || '';
    this.agentId = import.meta.env.VITE_WECHAT_WORK_AGENT_ID || '';
  }

  // 获取访问令牌
  async getAccessToken() {
    try {
      const response = await axios.get('https://qyapi.weixin.qq.com/cgi-bin/gettoken', {
        params: {
          corpid: this.corpId,
          corpsecret: this.agentSecret
        }
      });

      if (response.data.errcode === 0) {
        return response.data.access_token;
      } else {
        throw new Error(`获取访问令牌失败: ${response.data.errmsg}`);
      }
    } catch (error) {
      console.error('Error getting access token:', error);
      throw error;
    }
  }

  // 发送文本消息到指定用户
  async sendTextMessage(userId, message) {
    try {
      const accessToken = await this.getAccessToken();

      const response = await axios.post(
        `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${accessToken}`,
        {
          touser: userId,
          msgtype: "text",
          agentid: this.agentId,
          text: {
            content: message
          },
          safe: 0
        }
      );

      if (response.data.errcode === 0) {
        console.log('Message sent successfully');
        return response.data;
      } else {
        throw new Error(`发送消息失败: ${response.data.errmsg}`);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  }

  // 发送图文消息（更适合展示天气信息）
  async sendNewsMessage(userId, articles) {
    try {
      const accessToken = await this.getAccessToken();

      const response = await axios.post(
        `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${accessToken}`,
        {
          touser: userId,
          msgtype: "news",
          agentid: this.agentId,
          news: {
            articles: articles
          },
          safe: 0
        }
      );

      if (response.data.errcode === 0) {
        console.log('News message sent successfully');
        return response.data;
      } else {
        throw new Error(`发送图文消息失败: ${response.data.errmsg}`);
      }
    } catch (error) {
      console.error('Error sending news message:', error);
      throw error;
    }
  }

  // 批量发送消息到部门
  async sendTextMessageToDepartment(departmentId, message) {
    try {
      const accessToken = await this.getAccessToken();

      const response = await axios.post(
        `https://qyapi.weixin.qq.com/cgi-bin/message/send?access_token=${accessToken}`,
        {
          toparty: departmentId,
          msgtype: "text",
          agentid: this.agentId,
          text: {
            content: message
          },
          safe: 0
        }
      );

      if (response.data.errcode === 0) {
        console.log('Message sent to department successfully');
        return response.data;
      } else {
        throw new Error(`发送部门消息失败: ${response.data.errmsg}`);
      }
    } catch (error) {
      console.error('Error sending department message:', error);
      throw error;
    }
  }

  // 模拟发送消息的方法（用于演示）
  async sendMockMessage(userId, message) {
    console.log(`模拟发送企业微信消息至用户 ${userId}: ${message}`);
    return { errcode: 0, errmsg: 'ok', msgid: 'mock_msg_id' };
  }
}

export default new WeChatWorkService();