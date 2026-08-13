import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Clock, AlertCircle, TrendingUp } from 'lucide-react';
import { fetchMemberProjects } from '../../features/projects/projectsSlice';
import { fetchUserTasks } from '../../features/tasks/tasksSlice';
import { formatDate, getDeadlineStatus, statusLabels } from '../../utils/helpers';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const MemberDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.auth);
  const { items: projects, loading: projectsLoading } = useSelector((state) => state.projects);
  const { items: tasks, loading: tasksLoading } = useSelector((state) => state.tasks);

  useEffect(() => {
    if (userData?.uid) {
      dispatch(fetchMemberProjects(userData.uid));
      dispatch(fetchUserTasks(userData.uid));
    }
  }, [userData?.uid, dispatch]);

  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const completedTasks = tasks.filter(t => t.status === 'completed');
  const overdueTasks = tasks.filter(t => {
    if (!t.dueDate || t.status === 'completed') return false;
    const due = t.dueDate.toDate ? t.dueDate.toDate() : new Date(t.dueDate);
    return due < new Date();
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={CheckSquare} label="My Tasks" value={tasks.length} color="blue" />
        <StatCard icon={Clock} label="Pending" value={pendingTasks.length} color="amber" />
        <StatCard icon={TrendingUp} label="Completed" value={completedTasks.length} color="green" />
        <StatCard icon={AlertCircle} label="Overdue" value={overdueTasks.length} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">My Projects</h2>
          {projectsLoading ? <LoadingSpinner /> : projects.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No projects assigned</p>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 5).map(project => (
                <div 
                  key={project.id} 
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <p className="font-medium text-gray-900 dark:text-white">{project.name}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-gray-500 dark:text-gray-400">{formatDate(project.endDate)}</span>
                    <span className="text-xs font-medium text-primary-600 dark:text-primary-400">{project.progress || 0}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Upcoming Tasks</h2>
          {tasksLoading ? <LoadingSpinner /> : pendingTasks.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No pending tasks</p>
          ) : (
            <div className="space-y-3">
              {pendingTasks.slice(0, 5).map(task => (
                <div 
                  key={task.id} 
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <p className="font-medium text-gray-900 dark:text-white text-sm">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200">
                      {statusLabels[task.status]}
                    </span>
                    {task.dueDate && (
                      <span className={`text-xs ${getDeadlineStatus(task.dueDate).color === 'red' ? 'text-red-500 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}`}>
                        {getDeadlineStatus(task.dueDate).label}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => {
  const colors = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
    green: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
    red: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
  };

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{value}</p>
        </div>
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;