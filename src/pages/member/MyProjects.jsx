import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FolderKanban, ArrowRight, Users } from 'lucide-react';
import { fetchMemberProjects } from '../../features/projects/projectsSlice';
import { formatDate, projectStatusLabels } from '../../utils/helpers';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EmptyState from '../../components/ui/EmptyState';

const MemberProjects = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.auth);
  const { items: projects, loading } = useSelector((state) => state.projects);

  useEffect(() => {
    if (userData?.uid) {
      dispatch(fetchMemberProjects(userData.uid));
    }
  }, [userData?.uid, dispatch]);

  if (loading) return <LoadingSpinner />;

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">My Projects</h1>
      
      {projects.length === 0 ? (
        <EmptyState 
          title="No projects assigned" 
          description="You haven't been assigned to any projects yet."
          icon={FolderKanban}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <div 
              key={project.id} 
              onClick={() => navigate(`/projects/${project.id}`)}
              className="card hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 transition-colors">
                  {project.name}
                </h3>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{project.description}</p>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                  {projectStatusLabels[project.status]}
                </span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>{formatDate(project.startDate)} - {formatDate(project.endDate)}</span>
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  <span>{project.memberIds?.length || 0}</span>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-medium text-gray-900 dark:text-white">{project.progress || 0}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                  <div className="bg-primary-600 h-1.5 rounded-full" style={{ width: `${project.progress || 0}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MemberProjects;