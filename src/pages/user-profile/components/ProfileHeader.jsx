import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ProfileHeader = ({ userProfile, onProfileUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedProfile, setEditedProfile] = useState(userProfile);
  const [isUploading, setIsUploading] = useState(false);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    onProfileUpdate(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(userProfile);
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target?.files?.[0];
    if (file) {
      setIsUploading(true);
      // Simulate upload delay
      setTimeout(() => {
        const newPhotoUrl = URL.createObjectURL(file);
        setEditedProfile(prev => ({
          ...prev,
          avatar: newPhotoUrl
        }));
        setIsUploading(false);
      }, 1500);
    }
  };

  return (
    <div className="glass-morphism rounded-2xl p-6 mb-6">
      <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
        {/* Profile Photo Section */}
        <div className="relative">
          <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden bg-gradient-to-br from-primary to-secondary shadow-floating">
            {isUploading ? (
              <div className="w-full h-full flex items-center justify-center">
                <Icon name="Loader2" size={32} className="text-white animate-spin" />
              </div>
            ) : (
              <Image
                src={editedProfile?.avatar}
                alt="Profile photo"
                className="w-full h-full object-cover"
              />
            )}
          </div>
          
          {/* Upload Button */}
          <div className="absolute -bottom-2 -right-2">
            <label htmlFor="photo-upload" className="cursor-pointer">
              <div className="w-10 h-10 bg-primary hover:bg-secondary rounded-full flex items-center justify-center shadow-floating transition-all duration-micro hover:scale-105">
                <Icon name="Camera" size={18} color="white" />
              </div>
            </label>
            <input
              id="photo-upload"
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Profile Information */}
        <div className="flex-1 w-full lg:w-auto">
          <div className="text-center lg:text-left mb-6">
            {isEditing ? (
              <div className="space-y-4">
                <Input
                  label="Full Name"
                  type="text"
                  value={editedProfile?.name}
                  onChange={(e) => handleInputChange('name', e?.target?.value)}
                  placeholder="Enter your full name"
                  className="mb-4"
                />
                <Input
                  label="Email Address"
                  type="email"
                  value={editedProfile?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  placeholder="Enter your email"
                />
              </div>
            ) : (
              <>
                <h1 className="text-3xl font-heading font-heading-bold text-text-primary mb-2">
                  {userProfile?.name}
                </h1>
                <p className="text-text-secondary font-body font-body-normal mb-1">
                  {userProfile?.email}
                </p>
                <p className="text-sm text-text-secondary font-caption font-caption-normal">
                  Member since {userProfile?.joinDate}
                </p>
              </>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            {isEditing ? (
              <>
                <Button
                  variant="default"
                  onClick={handleSave}
                  iconName="Check"
                  iconPosition="left"
                  className="flex-1 sm:flex-none"
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  iconName="X"
                  iconPosition="left"
                  className="flex-1 sm:flex-none"
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button
                variant="outline"
                onClick={handleEdit}
                iconName="Edit"
                iconPosition="left"
                className="flex-1 sm:flex-none"
              >
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 w-full lg:w-auto">
          <div className="glass-morphism rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-primary mb-1">
              {userProfile?.stats?.tasksCompleted}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Tasks Completed
            </div>
          </div>
          <div className="glass-morphism rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-secondary mb-1">
              {userProfile?.stats?.currentStreak}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Day Streak
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;