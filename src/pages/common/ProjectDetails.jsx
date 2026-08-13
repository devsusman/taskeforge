import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  ArrowLeft, 
  Calendar, 
  Users, 
  User, 
  Plus, 
  Trash2, 
  CheckSquare,
  Clock
} from 'lucide-react';
import { fetchTasks, createTask, deleteTask } from '../../features/tasks/tasksSlice';
import { projectService } from '../../services/projectService';
import { authService } from '../../services/authService';
import { notificationService } from '../../services/notificationService';
import { useRole } from '../../hooks/useRole';
import { formatDate, getDeadlineStatus, projectStatusLabels, projectPriorityLabels, statusLabels } from '../../utils/helpers';
import Modal from '../../components/ui/Modal';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import StatusBadge from '../../components/ui/StatusBadge';
import PriorityBadge from '../../components/ui/PriorityBadge';
import EmptyState from '../../components/ui/EmptyState';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import toast from 'react-hot-toast';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.auth);
  const { items: tasks, loading: tasksLoading } = useSelector((state) => state.tasks);
  const { isAdmin, isManager } = useRole();
  
  const [project, setProject] = useState(null);
  const [members, setMembers] = useState([]);
  const [manager, setManager] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    assigneeId: '',
    priority: 'medium',
    dueDate: '',
  });
  const [statusFilter, setStatusFilter] = useState('all');

  const canManage = isAdmin || (isManager && project?.managerId === userData?.uid);

  useEffect(() => {
    loadProject();
  }, [projectId]);

  useEffect(() => {
    if (projectId) {
      dispatch(fetchTasks(projectId));
    }
  }, [projectId, dispatch]);

  const loadProject = async () => {
    try {
      const proj = await projectService.getProjectById(projectId);
      if (!proj) {
        toast.error('Project not found');
        navigate(-1);
        return;
      }
      setProject(proj);
      
      if (proj.managerId) {
        const mgr = await authService.getUserById(proj.managerId);
        setManager(mgr);
      }
      
      if (proj.memberIds?.length > 0) {
        const memberPromises = proj.memberIds.map(id => authService.getUserById(id));
        const memberData = await Promise.all(memberPromises);
        setMembers(memberData.filter(Boolean));
      }
    } catch (error) {
      toast.error('Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) {
      toast.error('Task title is required');
      return;
    }
    
    await dispatch(createTask({
      ...taskForm,
      projectId,
      status: 'todo',
      createdBy: userData.uid,
    }));
    
    if (taskForm.assigneeId) {
      await notificationService.createNotification({
        userId: taskForm.assigneeId,
        type: 'task_assigned',
        taskTitle: taskForm.title,
        projectId,
        createdBy: userData.uid,
        createdByName: userData.displayName,
      });
    }
    
    setIsTaskModalOpen(false);
    setTaskForm({ title: '', description: '', assigneeId: '', priority: 'medium', dueDate: '' });
    await projectService.updateProjectProgress(projectId);
    loadProject();
  };

  const handleDeleteTask = async () => {
    if (taskToDelete) {
      await dispatch(deleteTask(taskToDelete));
      setIsDeleteDialogOpen(false);
      setTaskToDelete(null);
      await projectService.updateProjectProgress(projectId);
      loadProject();
    }
  };

  const filteredTasks = statusFilter === 'all' 
    ? tasks 
    : tasks.filter(t => t.status === statusFilter);

  const taskStats = {
    todo: tasks.filter(t => t.status === 'todo').length,
    inprogress: tasks.filter(t => t.status === 'inprogress').length,
    review: tasks.filter(t => t.status === 'review').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft className="w-4 h-4 mr-1" /> Back
      </button>

      <div className="card mb-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{project?.name}</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">{project?.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                {projectStatusLabels[project?.status]}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                {projectPriorityLabels[project?.priority]}
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(project?.startDate)} - {formatDate(project?.endDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>Manager: {manager?.displayName || 'Unassigned'}</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Progress</span>
            <span className="text-sm font-medium text-primary-600">{project?.progress || 0}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div 
              className="bg-primary-600 h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${project?.progress || 0}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {Object.entries(taskStats).map(([status, count]) => (
          <div key={status} className="card p-4">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{count}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{statusLabels[status]}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <CheckSquare className="w-5 h-5" />
            Tasks
          </h2>
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field text-sm py-1.5"
            >
              <option value="all">All Status</option>
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="review">Review</option>
              <option value="completed">Completed</option>
            </select>
            {canManage && (
              <button onClick={() => setIsTaskModalOpen(true)} className="btn-primary text-sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Task
              </button>
            )}
          </div>
        </div>

        {tasksLoading ? (
          <LoadingSpinner />
        ) : filteredTasks.length === 0 ? (
          <EmptyState
            title="No tasks yet"
            description="Create your first task to get started."
            icon={CheckSquare}
            action={canManage && (
              <button onClick={() => setIsTaskModalOpen(true)} className="btn-primary text-sm">
                <Plus className="w-4 h-4 mr-1" />
                Add Task
              </button>
            )}
          />
        ) : (
          <div className="space-y-3">
            {filteredTasks.map((task) => (
              <div 
                key={task.id} 
                onClick={() => navigate(`/tasks/${task.id}`)}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 dark:text-white truncate">{task.title}</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <StatusBadge status={task.status} />
                    <PriorityBadge priority={task.priority} />
                    {task.dueDate && (
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(task.dueDate)}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  {canManage && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setTaskToDelete(task.id);
                        setIsDeleteDialogOpen(true);
                      }}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} title="Create New Task">
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
            <input
              type="text"
              value={taskForm.title}
              onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
              className="input-field"
              placeholder="Task title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
            <textarea
              value={taskForm.description}
              onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Task description"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Assignee</label>
              <select
                value={taskForm.assigneeId}
                onChange={(e) => setTaskForm({ ...taskForm, assigneeId: e.target.value })}
                className="input-field"
              >
                <option value="">Select assignee</option>
                {members.map((member) => (
                  <option key={member.uid} value={member.uid}>{member.displayName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
              <select
                value={taskForm.priority}
                onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value })}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
            <input
              type="date"
              value={taskForm.dueDate}
              onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={() => setIsTaskModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Create Task</button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        onClose={() => setIsDeleteDialogOpen(false)}
        onConfirm={handleDeleteTask}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
      />
    </div>
  );
};

export default ProjectDetails;