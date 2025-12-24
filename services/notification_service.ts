// Notification service for One Good Thing app
// Follows README specification for respectful, opt-in notifications

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import thing_service from './thing_service';

class NotificationService {
  private hasPermission: boolean = false;
  private permissionAsked: boolean = false;
  
  // Notification messages by schedule (as per README spec)
  private firstWeekMessages = [
    "If you want to, what's one good thing today?",
    "A sentence is enough.",
    "One small thing counts too.",
    "No pressure. Just one good thing.",
    "If something comes to mind, you can write it here.",
    "Still here if you need it.",
    "Write if you feel like it."
  ];

  private firstMonthMessages = [
    "Just one good thing.",
    "Something good happened today. You can keep it.",
    "A sentence. Then you're done.",
    "If today had one soft moment, this is a place for it.",
    "No rush. It's here."
  ];

  private activeUserMessages = [
    "Still here.",
    "If today gives you one thing, you know where to put it.",
    "This can stay small.",
    "No expectations today.",
    "Write. Or don't."
  ];

  async initializeNotifications() {
    try {
      const { status } = await Notifications.getPermissionsAsync();
      this.hasPermission = status === 'granted';
      
      // Set notification handler for when app is foregrounded
      Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: false, // Quiet notifications as per README
          shouldSetBadge: false,
        }),
      });
      
      console.log('Notifications service initialized');
    } catch (error) {
      console.error('Failed to initialize notifications:', error);
    }
  }

  async requestPermissionAfterSave() {
    try {
      // Ask after the first successful save (or after 2nd save), not on first launch
      const thingCount = await thing_service.getThingCount();
      
      if (thingCount >= 1 && !this.permissionAsked) {
        this.permissionAsked = true;
        
        const { status } = await Notifications.requestPermissionsAsync();
        this.hasPermission = status === 'granted';
        
        if (this.hasPermission) {
          this.scheduleNotifications();
        }
      }
    } catch (error) {
      console.error('Failed to request notification permissions:', error);
    }
  }

  private async scheduleNotifications() {
    if (!this.hasPermission) {
      return;
    }

    try {
      // Cancel existing notifications
      await Notifications.cancelAllScheduledNotificationsAsync();

      const thingCount = await thing_service.getThingCount();
      const currentDate = new Date();
      
      // Determine user phase and schedule accordingly
      if (thingCount <= 7) {
        // First week (daily max, same time)
        this.scheduleFirstWeekNotifications();
      } else if (thingCount <= 30) {
        // First month (every 2-3 days)
        this.scheduleFirstMonthNotifications();
      } else {
        // Active users (weekly max or off)
        this.scheduleActiveUserNotifications();
      }
      
    } catch (error) {
      console.error('Failed to schedule notifications:', error);
    }
  }

  private scheduleFirstWeekNotifications() {
    // Daily notifications for first week
    // Max 1 notification per 24h, same time each day
    
    const messages = this.firstWeekMessages;
    const notificationTime = this.getPreferredTime(); // Default 6 PM
    
    for (let i = 0; i < 7; i++) {
      const messageIndex = i % messages.length;
      const scheduledDate = new Date();
      scheduledDate.setDate(scheduledDate.getDate() + i + 1);
      scheduledDate.setHours(notificationTime.hour, notificationTime.minute, 0, 0);
      
      this.scheduleNotification(
        messages[messageIndex],
        scheduledDate,
        `first-week-${i}`
      );
    }
  }

  private scheduleFirstMonthNotifications() {
    // Every 2-3 days for first month
    const messages = this.firstMonthMessages;
    const notificationTime = this.getPreferredTime();
    
    let dayOffset = 2; // Start 2 days from now
    
    for (let i = 0; i < 10; i++) { // ~month worth
      const messageIndex = i % messages.length;
      const scheduledDate = new Date();
      scheduledDate.setDate(scheduledDate.getDate() + dayOffset);
      scheduledDate.setHours(notificationTime.hour, notificationTime.minute, 0, 0);
      
      this.scheduleNotification(
        messages[messageIndex],
        scheduledDate,
        `first-month-${i}`
      );
      
      // Vary the interval (2-3 days)
      dayOffset += Math.random() < 0.5 ? 2 : 3;
    }
  }

  private scheduleActiveUserNotifications() {
    // Weekly max or off for active users
    const messages = this.activeUserMessages;
    const notificationTime = this.getPreferredTime();
    
    // Schedule one weekly notification
    const scheduledDate = new Date();
    scheduledDate.setDate(scheduledDate.getDate() + 7);
    scheduledDate.setHours(notificationTime.hour, notificationTime.minute, 0, 0);
    
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    this.scheduleNotification(
      randomMessage,
      scheduledDate,
      'active-user-weekly'
    );
  }

  private async scheduleNotification(message: string, date: Date, identifier: string) {
    try {
      // Never notify if user already wrote today
      const hasThingToday = await thing_service.hasThingCreatedToday();
      if (hasThingToday) {
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'One Good Thing',
          body: message,
          sound: false, // Quiet notifications
        },
        trigger: {
          date: date,
        },
        identifier: identifier,
      });

      console.log(`Scheduled notification: ${message} for ${date.toISOString()}`);
    } catch (error) {
      console.error('Failed to schedule individual notification:', error);
    }
  }

  private getPreferredTime() {
    // TODO: Get from user settings/flags
    // Default to 6 PM
    return { hour: 18, minute: 0 };
  }

  async cancelAllNotifications() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      console.log('All notifications cancelled');
    } catch (error) {
      console.error('Failed to cancel notifications:', error);
    }
  }

  async checkShouldSkipNotification(): Promise<boolean> {
    try {
      // Global rules from README:
      // - Never notify if user already wrote today
      // - Max 1 notification per 24h
      
      const hasThingToday = await thing_service.hasThingCreatedToday();
      if (hasThingToday) {
        return true; // Skip notification
      }

      // TODO: Add logic to check if notification was already sent today
      
      return false;
    } catch (error) {
      console.error('Failed to check notification skip condition:', error);
      return true; // Skip on error to be safe
    }
  }
}

export default new NotificationService();