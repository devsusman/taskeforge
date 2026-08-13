import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { User, Mail, Shield, Calendar, Save, Loader2 } from 'lucide-react';
import { authService } from '../../services/authService';
import { updateUserData } from '../../features/auth/authSlice';
import { getInitials, formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, userData } = useSelector((state) => state.auth);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    displayName: userData?.displayName || '',
    email: userData?.email || '',
  });

  const handleSave = async () => {
    if (!formData.displayName.trim()) {
      toast.error('Name is required');
      return;
    }
    setLoading(true);
    try {
      const updated = await authService.updateUserProfile(user.uid, {
        displayName: formData.displayName,
      });
      dispatch(updateUserData(updated));
      toast.success('Profile updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const roleLabels = {
    admin: 'Administrator',
    manager: 'Project Manager',
    member: 'Team Member',
  };

  const roleColors = {
    admin: 'bg-purple-100 text-purple-800',
    manager: 'bg-blue-100 text-blue-800',
    member: 'bg-green-100 text-green-800',
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile</h1>

      <div className="card">
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
            <span className="text-primary-700 dark:text-primary-300 text-2xl font-bold">
              {getInitials(userData?.displayName)}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{userData?.displayName}</h2>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-1 ${roleColors[userData?.role]}`}>
              {roleLabels[userData?.role]}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <User className="w-4 h-4 inline mr-1" />
              Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                value={formData.displayName}
                onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
                className="input-field"
              />
            ) : (
              <p className="text-gray-900 dark:text-white">{userData?.displayName}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <Mail className="w-4 h-4 inline mr-1" />
              Email
            </label>
            <p className="text-gray-900 dark:text-white">{userData?.email}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <Shield className="w-4 h-4 inline mr-1" />
              Role
            </label>
            <p className="text-gray-900 dark:text-white">{roleLabels[userData?.role]}</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              <Calendar className="w-4 h-4 inline mr-1" />
              Member Since
            </label>
            <p className="text-gray-900 dark:text-white">
              {userData?.createdAt ? formatDate(userData.createdAt) : 'N/A'}
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                disabled={loading}
                className="btn-primary disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                Save Changes
              </button>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setFormData({ displayName: userData?.displayName || '', email: userData?.email || '' });
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="btn-primary"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;