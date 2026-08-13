import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  FolderKanban, 
  CheckSquare, 
  TrendingUp
} from 'lucide-react';
import { fetchProjects } from '../../features/projects/projectsSlice';
import { fetchTasks } from '../../features/tasks/tasksSlice';
import { authService } from '../../services/authService';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../../components/ui/LoadingSpinner';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: projects, loading: projectsLoading } = useSelector((state) => state.projects);
  const { items: allTasks } = useSelector((state) => state.tasks);
  const [stats, setStats] = React.useState({
    totalUsers: 0,
    totalManagers: 0,
    totalMembers: 0,
  });

  useEffect(() => {
    dispatch(fetchProjects());
    loadStats();
  }, [dispatch]);

  const loadStats = async () => {
    const users = await authService.getAllUsers();
    setStats({
      totalUsers: users.length,
      totalManagers: users.filter(u => u.role === 'manager').length,
      totalMembers: users.filter(u => u.role === 'member').length,
    });
  };

  const activeProjects = projects.filter(p => p.status === 'active').length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  
  const taskStats = {
    todo: allTasks.filter(t => t.status === 'todo').length,
    inprogress: allTasks.filter(t => t.status === 'inprogress').length,
    completed: allTasks.filter(t => t.status === 'completed').length,
  };

  const recentProjects = [...projects].sort((a, b) => {
    const aDate = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
    const bDate = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
    return bDate - aDate;
  }).slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Administrator Dashboard</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={Users} label="Total Users" value={stats.totalUsers} color="blue" />
        <StatCard icon={FolderKanban} label="Active Projects" value={activeProjects} color="green" />
        <StatCard icon={CheckSquare} label="Total Tasks" value={allTasks.length} color="purple" />
        <StatCard icon={TrendingUp} label="Completed Tasks" value={taskStats.completed} color="amber" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Projects</h2>
          {projectsLoading ? (
            <LoadingSpinner />
          ) : recentProjects.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No projects yet</p>
          ) : (
            <div className="space-y-3">
              {recentProjects.map(project => (
                <div 
                  key={project.id} 
                  onClick={() => navigate(`/projects/${project.id}`)}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{project.name}</p>
                    <p className="text-xs text-gray-500">{formatDate(project.createdAt)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 dark:text-gray-400">{project.progress || 0}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Task Overview</h2>
          <div className="space-y-4">
            <ProgressBar label="To Do" value={taskStats.todo} total={allTasks.length} color="bg-gray-500" />
            <ProgressBar label="In Progress" value={taskStats.inprogress} total={allTasks.length} color="bg-amber-500" />
            <ProgressBar label="Completed" value={taskStats.completed} total={allTasks.length} color="bg-emerald-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => {
  const colors = {
    blue: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    green: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
    purple: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    amber: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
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

const ProgressBar = ({ label, value, total, color }) => {
  const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-600 dark:text-gray-400">{label}</span>
        <span className="text-gray-900 dark:text-white font-medium">{value} ({percentage}%)</span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
};

export default AdminDashboard;