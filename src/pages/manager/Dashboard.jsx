import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FolderKanban, CheckSquare, Clock, AlertCircle } from 'lucide-react';
import { fetchManagerProjects } from '../../features/projects/projectsSlice';
import { fetchUserTasks } from '../../features/tasks/tasksSlice';
import { formatDate, getDeadlineStatus, statusLabels } from '../../utils/helpers';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const ManagerDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.auth);
  const { items: projects, loading: projectsLoading } = useSelector((state) => state.projects);
  const { items: tasks, loading: tasksLoading } = useSelector((state) => state.tasks);

  useEffect(() => {
    if (userData?.uid) {
      dispatch(fetchManagerProjects(userData.uid));
      dispatch(fetchUserTasks(userData.uid));
    }
  }, [userData?.uid, dispatch]);

  const activeProjects = projects.filter(p => p.status === 'active');
  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const overdueTasks = tasks.filter(t => {
    if (!t.dueDate || t.status === 'completed') return false;
    const due = t.dueDate.toDate ? t.dueDate.toDate() : new Date(t.dueDate);
    return due < new Date();
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Project Manager Dashboard</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={FolderKanban} label="My Projects" value={projects.length} color="blue" />
        <StatCard icon={CheckSquare} label="Total Tasks" value={tasks.length} color="purple" />
        <StatCard icon={Clock} label="Pending Tasks" value={pendingTasks.length} color="amber" />
        <StatCard icon={AlertCircle} label="Overdue" value={overdueTasks.length} color="red" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Active Projects</h2>
          {projectsLoading ? <LoadingSpinner /> : activeProjects.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No active projects</p>
          ) : (
            <div className="space-y-3">
              {activeProjects.slice(0, 5).map(project => (
                <div 
                  key={project.id} 
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{project.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{formatDate(project.endDate)}</p>
                    </div>
                    <span className="text-sm font-medium text-primary-600">{project.progress || 0}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                    <div className="bg-primary-600 h-1.5 rounded-full" style={{ width: `${project.progress || 0}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Tasks</h2>
          {tasksLoading ? <LoadingSpinner /> : tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No tasks yet</p>
          ) : (
            <div className="space-y-3">
              {tasks.slice(0, 5).map(task => (
                <div 
                  key={task.id} 
                  onClick={() => navigate(`/tasks/${task.id}`)}
                  className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <p className="font-medium text-gray-900 dark:text-white text-sm">{task.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      task.status === 'completed' ? 'bg-green-100 text-green-800' :
                      task.status === 'inprogress' ? 'bg-amber-100 text-amber-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {task.status}
                    </span>
                    {task.dueDate && (
                      <span className="text-xs text-gray-500">{getDeadlineStatus(task.dueDate).label}</span>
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
    purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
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

export default ManagerDashboard;