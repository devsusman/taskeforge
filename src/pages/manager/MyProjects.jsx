import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Users, Edit2 } from 'lucide-react';
import { fetchManagerProjects, updateProject } from '../../features/projects/projectsSlice';
import { authService } from '../../services/authService';
import { projectService } from '../../services/projectService';
import { notificationService } from '../../services/notificationService';
import Modal from '../../components/ui/Modal';
import LoadingSpinner from '../../components/ui/LoadingSpinner';
import EmptyState from '../../components/ui/EmptyState';
import { formatDate, projectStatusLabels, projectPriorityLabels } from '../../utils/helpers';
import toast from 'react-hot-toast';

const ManagerProjects = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.auth);
  const { items: projects, loading } = useSelector((state) => state.projects);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isMembersModalOpen, setIsMembersModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [allMembers, setAllMembers] = useState([]);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    if (userData?.uid) {
      dispatch(fetchManagerProjects(userData.uid));
      loadMembers();
    }
  }, [userData?.uid, dispatch]);

  const loadMembers = async () => {
    const members = await authService.getUsersByRole('member');
    setAllMembers(members);
  };

  const handleUpdateProject = async (e) => {
    e.preventDefault();
    await dispatch(updateProject({ 
      projectId: selectedProject.id, 
      updates: editForm 
    }));
    setIsEditModalOpen(false);
    setSelectedProject(null);
  };

  const handleAddMember = async (memberId) => {
    await projectService.addMemberToProject(selectedProject.id, memberId);
    
    await notificationService.createNotification({
      userId: memberId,
      type: 'project_assigned',
      projectName: selectedProject.name,
      createdBy: userData.uid,
      createdByName: userData.displayName,
    });
    
    toast.success('Member added');
    const updated = await projectService.getProjectById(selectedProject.id);
    setSelectedProject(updated);
  };

  const handleRemoveMember = async (memberId) => {
    await projectService.removeMemberFromProject(selectedProject.id, memberId);
    toast.success('Member removed');
    const updated = await projectService.getProjectById(selectedProject.id);
    setSelectedProject(updated);
  };

  const filteredProjects = projects.filter(p => 
    p.name?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Projects</h1>
      </div>

      <div className="card mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : filteredProjects.length === 0 ? (
        <EmptyState title="No projects assigned" description="You don't have any assigned projects yet." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <div key={project.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 
                  className="font-semibold text-gray-900 dark:text-white truncate pr-2 cursor-pointer hover:text-primary-600"
                  onClick={() => navigate(`/projects/${project.id}`)}
                >
                  {project.name}
                </h3>
                <div className="flex gap-1">
                  <button
                    onClick={() => {
                      setSelectedProject(project);
                      setEditForm(project);
                      setIsEditModalOpen(true);
                    }}
                    className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProject(project);
                      setIsMembersModalOpen(true);
                    }}
                    className="p-1.5 text-gray-400 hover:text-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                  >
                    <Users className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-4">{project.description}</p>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                  {projectStatusLabels[project.status]}
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-primary-100 text-primary-800">
                  {projectPriorityLabels[project.priority]}
                </span>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {formatDate(project.startDate)} - {formatDate(project.endDate)}
              </div>

              <div>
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

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Edit Project">
        <form onSubmit={handleUpdateProject} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
            <input
              type="text"
              value={editForm.name || ''}
              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
            <textarea
              value={editForm.description || ''}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              className="input-field"
              rows={3}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Status</label>
              <select
                value={editForm.status || 'planning'}
                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                className="input-field"
              >
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="onhold">On Hold</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Priority</label>
              <select
                value={editForm.priority || 'medium'}
                onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
                className="input-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <button type="button" onClick={() => setIsEditModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Save Changes</button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isMembersModalOpen} onClose={() => setIsMembersModalOpen(false)} title="Manage Members">
        <div className="space-y-4">
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Current Members</h3>
            <div className="space-y-2">
              {selectedProject?.memberIds?.map(memberId => {
                const member = allMembers.find(m => m.uid === memberId);
                return member ? (
                  <div key={memberId} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="text-sm text-gray-900 dark:text-white">{member.displayName}</span>
                    <button
                      onClick={() => handleRemoveMember(memberId)}
                      className="text-xs text-red-500 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                ) : null;
              })}
              {(!selectedProject?.memberIds || selectedProject.memberIds.length === 0) && (
                <p className="text-sm text-gray-500">No members assigned</p>
              )}
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Add Members</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {allMembers
                .filter(m => !selectedProject?.memberIds?.includes(m.uid))
                .map(member => (
                  <div key={member.uid} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <span className="text-sm text-gray-900 dark:text-white">{member.displayName}</span>
                    <button
                      onClick={() => handleAddMember(member.uid)}
                      className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                    >
                      Add
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ManagerProjects;