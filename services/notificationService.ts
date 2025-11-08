// This service handles scheduling and canceling of notifications.

const AM_TAG = 'attendance-reminder-am';
const PM_TAG = 'attendance-reminder-pm';

/**
 * Checks if the browser supports the necessary APIs for scheduled notifications.
 * @returns {boolean} True if supported, false otherwise.
 */
const checkSupport = (): boolean => {
    if (!('Notification' in window)) {
        alert('This browser does not support desktop notifications.');
        return false;
    }
    if (!('serviceWorker' in navigator)) {
        alert('This browser does not support service workers.');
        return false;
    }
    // @ts-ignore
    if (!('showTrigger' in window.Notification.prototype)) {
        alert('This browser does not support scheduled notifications. Please use a modern browser like Chrome for this feature.');
        return false;
    }
    return true;
};

/**
 * Calculates the timestamp for the next occurrence of a specific time.
 * @param {number} hour The hour (0-23).
 * @param {number} minute The minute (0-59).
 * @returns {number} The timestamp in milliseconds.
 */
const getNextTimestamp = (hour: number, minute: number): number => {
    const now = new Date();
    const target = new Date();
    target.setHours(hour, minute, 0, 0);

    // If target time is in the past for today, schedule for tomorrow
    if (now > target) {
        target.setDate(target.getDate() + 1);
    }
    
    return target.getTime();
};

/**
 * Schedules daily AM and PM notifications.
 */
export const scheduleDailyNotifications = async () => {
    if (!checkSupport()) return;

    const registration = await navigator.serviceWorker.ready;

    // Schedule AM notification for 7:58 AM
    const amTimestamp = getNextTimestamp(7, 58);
    registration.showNotification('Morning Attendance Reminder', {
        tag: AM_TAG,
        body: "Don't forget to mark today's morning attendance!",
        icon: '/assets/icon.svg',
        // @ts-ignore
        showTrigger: new window.TimestampTrigger(amTimestamp),
    });

    // Schedule PM notification for 7:58 PM
    const pmTimestamp = getNextTimestamp(19, 58);
    registration.showNotification('Evening Attendance Reminder', {
        tag: PM_TAG,
        body: "Don't forget to mark today's evening attendance!",
        icon: '/assets/icon.svg',
        // @ts-ignore
        showTrigger: new window.TimestampTrigger(pmTimestamp),
    });
    
    console.log(`Scheduled AM notification for ${new Date(amTimestamp).toLocaleString()}`);
    console.log(`Scheduled PM notification for ${new Date(pmTimestamp).toLocaleString()}`);
    alert('Daily attendance reminders have been scheduled!');
};

/**
 * Cancels all scheduled attendance notifications.
 */
export const cancelDailyNotifications = async () => {
    if (!checkSupport()) return;
    
    const registration = await navigator.serviceWorker.ready;
    // @ts-ignore: `includeTriggered` is a valid option but might be missing in some TS lib versions.
    const notifications = await registration.getNotifications({ includeTriggered: true });

    let cancelledCount = 0;
    notifications.forEach(notification => {
        if (notification.tag === AM_TAG || notification.tag === PM_TAG) {
            notification.close();
            cancelledCount++;
        }
    });

    if (cancelledCount > 0) {
        console.log(`Cancelled ${cancelledCount} scheduled attendance notifications.`);
        alert('Daily attendance reminders have been cancelled.');
    }
};

/**
 * Ensures that notifications are scheduled if they are enabled but not currently pending.
 * This acts as a self-healing mechanism when the app is opened.
 */
export const ensureNotificationsAreScheduled = async () => {
    if (!checkSupport() || Notification.permission !== 'granted') return;

    const registration = await navigator.serviceWorker.ready;
    // @ts-ignore: `includeTriggered` is a valid option but might be missing in some TS lib versions.
    const notifications = await registration.getNotifications({ includeTriggered: true });

    const amNotification = notifications.find(n => n.tag === AM_TAG);
    // @ts-ignore
    if (!amNotification || (amNotification.showTrigger && amNotification.showTrigger.timestamp < Date.now())) {
        const amTimestamp = getNextTimestamp(7, 58);
        registration.showNotification('Morning Attendance Reminder', {
            tag: AM_TAG,
            body: "Don't forget to mark today's morning attendance!",
            icon: '/assets/icon.svg',
            // @ts-ignore
            showTrigger: new window.TimestampTrigger(amTimestamp),
        });
    }

    const pmNotification = notifications.find(n => n.tag === PM_TAG);
    // @ts-ignore
    if (!pmNotification || (pmNotification.showTrigger && pmNotification.showTrigger.timestamp < Date.now())) {
        const pmTimestamp = getNextTimestamp(19, 58);
        registration.showNotification('Evening Attendance Reminder', {
            tag: PM_TAG,
            body: "Don't forget to mark today's evening attendance!",
            icon: '/assets/icon.svg',
            // @ts-ignore
            showTrigger: new window.TimestampTrigger(pmTimestamp),
        });
    }
};
