import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  MessageSquare, 
  Send,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { fetchTasks, updateTaskStatus, addTaskComment, setCurrentTask } from '../../features/tasks/tasksSlice';
import { taskService } from '../../services/taskService';
import { projectService } from '../../services/projectService';
import { authService } from '../../services/authService';
import { notificationService } from '../../services/notificationService';
import { useRole } from '../../hooks/useRole';
import { formatDate, formatDateTime, getDeadlineStatus, statusLabels } from '../../utils/helpers';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const TaskDetails = () => {
  const { taskId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.auth);
  const { currentTask, items: tasks } = useSelector((state) => state.tasks);
  const { isAdmin, isManager } = useRole();
  
  const [task, setTask] = useState(null);
  const [project, setProject] = useState(null);
  const [assignee, setAssignee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const statusFlow = ['todo', 'inprogress', 'review', 'completed'];

  useEffect(() => {
    loadTask();
  }, [taskId]);

  const loadTask = async () => {
    try {
      const taskData = await taskService.getTaskById(taskId);
      if (!taskData) {
        toast.error('Task not found');
        navigate(-1);
        return;
      }
      setTask(taskData);
      dispatch(setCurrentTask(taskData));
      
      if (taskData.projectId) {
        const proj = await projectService.getProjectById(taskData.projectId);
        setProject(proj);
      }
      
      if (taskData.assigneeId) {
        const user = await authService.getUserById(taskData.assigneeId);
        setAssignee(user);
      }
    } catch (error) {
      toast.error('Failed to load task');
    } finally {
      setLoading(false);
    }
  };

  const canUpdateStatus = isAdmin || isManager || task?.assigneeId === userData?.uid;

  const handleStatusChange = async (newStatus) => {
    if (!canUpdateStatus) {
      toast.error('You do not have permission to update this task');
      return;
    }
    
    await dispatch(updateTaskStatus({ taskId, status: newStatus }));
    
    const notifyUsers = [project?.managerId, task?.assigneeId].filter(Boolean);
    const uniqueUsers = [...new Set(notifyUsers)].filter(uid => uid !== userData.uid);
    
    for (const uid of uniqueUsers) {
      await notificationService.createNotification({
        userId: uid,
        type: 'task_status_changed',
        taskTitle: task.title,
        projectId: task.projectId,
        newStatus: statusLabels[newStatus],
        createdBy: userData.uid,
        createdByName: userData.displayName,
      });
    }
    
    await projectService.updateProjectProgress(task.projectId);
    loadTask();
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    
    setIsSubmitting(true);
    try {
      await dispatch(addTaskComment({
        taskId,
        comment: {
          text: comment,
          userId: userData.uid,
          userName: userData.displayName,
        }
      }));
      
      const notifyUsers = [project?.managerId, task?.assigneeId].filter(Boolean);
      const uniqueUsers = [...new Set(notifyUsers)].filter(uid => uid !== userData.uid);
      
      for (const uid of uniqueUsers) {
        await notificationService.createNotification({
          userId: uid,
          type: 'task_comment',
          taskTitle: task.title,
          projectId: task.projectId,
          createdBy: userData.uid,
          createdByName: userData.displayName,
        });
      }
      
      setComment('');
      loadTask();
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const deadlineStatus = getDeadlineStatus(task?.dueDate);

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </button>

      <div className="card mb-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{task?.title}</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">{task?.description || 'No description provided.'}</p>
            
            <div className="flex flex-wrap gap-2 mt-4">
              <StatusBadge status={task?.status} />
              <PriorityBadge priority={task?.priority} />
              {task?.dueDate && (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                  deadlineStatus.color === 'red' ? 'bg-red-100 text-red-800 border-red-200' :
                  deadlineStatus.color === 'orange' ? 'bg-orange-100 text-orange-800 border-orange-200' :
                  'bg-gray-100 text-gray-800 border-gray-200'
                }`}>
                  <Clock className="w-3 h-3 mr-1" />
                  {deadlineStatus.label}
                </span>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <Calendar className="w-4 h-4" />
              <span>Due: {formatDate(task?.dueDate)}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <User className="w-4 h-4" />
              <span>Assignee: {assignee?.displayName || 'Unassigned'}</span>
            </div>
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Project: {project?.name}</span>
            </div>
          </div>
        </div>

        {canUpdateStatus && (
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Update Status</h3>
            <div className="flex items-center gap-2 flex-wrap">
              {statusFlow.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={task?.status === status}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${task?.status === status 
                      ? 'bg-primary-600 text-white shadow-md' 
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }
                    disabled:opacity-100
                  `}
                >
                  {statusLabels[status]}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5" />
          Task Discussion
        </h2>

        <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
          {(!task?.comments || task.comments.length === 0) ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No comments yet. Start the discussion!</p>
            </div>
          ) : (
            task.comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-700 dark:text-primary-300 text-xs font-bold">
                    {comment.userName?.split(' ').map(n => n[0]).join('').toUpperCase() || '??'}
                  </span>
                </div>
                <div className="flex-1 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm text-gray-900 dark:text-white">{comment.userName}</span>
                    <span className="text-xs text-gray-400">{formatDateTime(comment.createdAt)}</span>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{comment.text}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleAddComment} className="flex gap-3">
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Add a comment..."
            className="input-field flex-1"
          />
          <button
            type="submit"
            disabled={isSubmitting || !comment.trim()}
            className="btn-primary disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskDetails;