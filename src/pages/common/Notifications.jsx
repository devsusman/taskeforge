import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Bell, Check, Clock } from 'lucide-react';
import { fetchNotifications, markNotificationRead, markAllNotificationsRead } from '../../features/notifications/notificationsSlice';
import { formatDateTime } from '../../utils/helpers';
import EmptyState from '../../components/ui/EmptyState';

const Notifications = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.auth);
  const { items: notifications, loading } = useSelector((state) => state.notifications);

  useEffect(() => {
    if (userData?.uid) {
      dispatch(fetchNotifications(userData.uid));
    }
  }, [userData?.uid, dispatch]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'task_assigned': return 'bg-blue-100 text-blue-600';
      case 'task_status_changed': return 'bg-amber-100 text-amber-600';
      case 'task_comment': return 'bg-purple-100 text-purple-600';
      case 'deadline_approaching': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getNotificationText = (notification) => {
    switch (notification.type) {
      case 'task_assigned': return `You were assigned to task "${notification.taskTitle}"`;
      case 'task_status_changed': return `Task "${notification.taskTitle}" status changed to ${notification.newStatus}`;
      case 'task_comment': return `New comment on "${notification.taskTitle}"`;
      case 'deadline_approaching': return `Deadline approaching for "${notification.taskTitle}"`;
      case 'project_assigned': return `You were assigned to project "${notification.projectName}"`;
      default: return notification.message || 'New notification';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={() => dispatch(markAllNotificationsRead(userData.uid))}
            className="btn-secondary text-sm"
          >
            <Check className="w-4 h-4 mr-2" />
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState
          title="No notifications yet"
          description="When you get notifications, they will appear here."
          icon={Bell}
        />
      ) : (
        <div className="space-y-2">
          {notifications.map((notification) => (
            <div
              key={notification.id}
              onClick={() => !notification.read && dispatch(markNotificationRead(notification.id))}
              className={`
                card p-4 cursor-pointer transition-all hover:shadow-md
                ${!notification.read ? 'border-l-4 border-l-primary-500 bg-primary-50/50 dark:bg-primary-900/10' : ''}
              `}
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getNotificationIcon(notification.type)}`}>
                  <Bell className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {getNotificationText(notification)}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {formatDateTime(notification.createdAt)}
                    </span>
                  </div>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-2" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications;