import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const DataManagement = ({ onDataAction }) => {
  const [exportOptions, setExportOptions] = useState({
    tasks: true,
    analytics: true,
    settings: false,
    sessions: false
  });
  const [isExporting, setIsExporting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const dataStats = {
    totalTasks: 1247,
    completedTasks: 892,
    totalSessions: 456,
    analyticsPoints: 12450,
    storageUsed: '2.3 MB',
    lastBackup: '2 days ago'
  };

  const handleExportOptionChange = (option, checked) => {
    setExportOptions(prev => ({
      ...prev,
      [option]: checked
    }));
  };

  const handleExportData = async () => {
    setIsExporting(true);
    
    // Simulate export process
    setTimeout(() => {
      const selectedData = Object.keys(exportOptions)?.filter(key => exportOptions?.[key])?.join(', ');
      
      onDataAction({
        type: 'export',
        data: exportOptions
      });
      
      setIsExporting(false);
      
      // Simulate file download
      const element = document.createElement('a');
      element?.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(`PurpleTodo Pro Data Export\nExported: ${selectedData}\nDate: ${new Date()?.toISOString()}`));
      element?.setAttribute('download', `purpletodo-export-${new Date()?.toISOString()?.split('T')?.[0]}.json`);
      element.style.display = 'none';
      document.body?.appendChild(element);
      element?.click();
      document.body?.removeChild(element);
    }, 3000);
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmText !== 'DELETE MY ACCOUNT') {
      return;
    }
    
    setIsDeleting(true);
    
    // Simulate account deletion
    setTimeout(() => {
      onDataAction({
        type: 'deleteAccount'
      });
      setIsDeleting(false);
    }, 2000);
  };

  const handleBackupData = async () => {
    onDataAction({
      type: 'backup'
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-1">
          Data Management
        </h3>
        <p className="text-sm text-text-secondary font-body font-body-normal">
          Export, backup, or delete your account data
        </p>
      </div>
      {/* Data Overview */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
            <Icon name="Database" size={20} className="text-primary" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-text-primary">
              Your Data Overview
            </h4>
            <p className="text-sm text-text-secondary font-caption font-caption-normal">
              Summary of your account information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-surface/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-primary mb-1">
              {dataStats?.totalTasks?.toLocaleString()}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Total Tasks
            </div>
          </div>
          
          <div className="bg-surface/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-secondary mb-1">
              {dataStats?.completedTasks?.toLocaleString()}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Completed
            </div>
          </div>
          
          <div className="bg-surface/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-accent mb-1">
              {dataStats?.totalSessions}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Pomodoro Sessions
            </div>
          </div>
          
          <div className="bg-surface/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-success mb-1">
              {dataStats?.analyticsPoints?.toLocaleString()}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Analytics Points
            </div>
          </div>
          
          <div className="bg-surface/50 rounded-lg p-4 text-center">
            <div className="text-2xl font-heading font-heading-bold text-text-primary mb-1">
              {dataStats?.storageUsed}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Storage Used
            </div>
          </div>
          
          <div className="bg-surface/50 rounded-lg p-4 text-center">
            <div className="text-sm font-body font-body-medium text-text-primary mb-1">
              {dataStats?.lastBackup}
            </div>
            <div className="text-xs text-text-secondary font-caption font-caption-normal">
              Last Backup
            </div>
          </div>
        </div>
      </div>
      {/* Export Data */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-secondary/20 rounded-lg flex items-center justify-center">
            <Icon name="Download" size={20} className="text-secondary" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-text-primary">
              Export Your Data
            </h4>
            <p className="text-sm text-text-secondary font-caption font-caption-normal">
              Download your data in JSON format
            </p>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <Checkbox
            label="Tasks and Projects"
            description="All your tasks, categories, and project data"
            checked={exportOptions?.tasks}
            onChange={(e) => handleExportOptionChange('tasks', e?.target?.checked)}
          />
          
          <Checkbox
            label="Analytics and Statistics"
            description="Productivity metrics and performance data"
            checked={exportOptions?.analytics}
            onChange={(e) => handleExportOptionChange('analytics', e?.target?.checked)}
          />
          
          <Checkbox
            label="Settings and Preferences"
            description="Theme, notification, and productivity settings"
            checked={exportOptions?.settings}
            onChange={(e) => handleExportOptionChange('settings', e?.target?.checked)}
          />
          
          <Checkbox
            label="Pomodoro Sessions"
            description="Timer history and session data"
            checked={exportOptions?.sessions}
            onChange={(e) => handleExportOptionChange('sessions', e?.target?.checked)}
          />
        </div>

        <Button
          variant="outline"
          onClick={handleExportData}
          loading={isExporting}
          iconName="Download"
          iconPosition="left"
          disabled={!Object.values(exportOptions)?.some(Boolean)}
          className="w-full sm:w-auto"
        >
          {isExporting ? 'Preparing Export...' : 'Export Selected Data'}
        </Button>
      </div>
      {/* Backup Data */}
      <div className="glass-morphism rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Icon name="Cloud" size={20} className="text-accent" />
            </div>
            <div>
              <h4 className="font-body font-body-semibold text-text-primary">
                Cloud Backup
              </h4>
              <p className="text-sm text-text-secondary font-caption font-caption-normal">
                Secure backup to cloud storage
              </p>
            </div>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={handleBackupData}
            iconName="CloudUpload"
            iconPosition="left"
          >
            Backup Now
          </Button>
        </div>

        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <Icon name="Info" size={20} className="text-accent" />
            <div>
              <p className="text-sm font-body font-body-medium text-accent">
                Automatic backups enabled
              </p>
              <p className="text-xs text-accent/80 font-caption font-caption-normal">
                Your data is automatically backed up daily at 2:00 AM
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Account */}
      <div className="glass-morphism rounded-xl p-6 border border-error/20">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-10 h-10 bg-error/20 rounded-lg flex items-center justify-center">
            <Icon name="Trash2" size={20} className="text-error" />
          </div>
          <div>
            <h4 className="font-body font-body-semibold text-error">
              Delete Account
            </h4>
            <p className="text-sm text-text-secondary font-caption font-caption-normal">
              Permanently delete your account and all data
            </p>
          </div>
        </div>

        {!showDeleteConfirm ? (
          <div className="space-y-4">
            <div className="bg-error/10 border border-error/20 rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <Icon name="AlertTriangle" size={20} className="text-error mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-body font-body-medium text-error mb-2">
                    This action cannot be undone
                  </p>
                  <ul className="space-y-1 text-xs text-error/80 font-caption font-caption-normal">
                    <li>• All your tasks and projects will be permanently deleted</li>
                    <li>• Your analytics and productivity data will be lost</li>
                    <li>• Your account settings and preferences will be removed</li>
                    <li>• You will lose access to all premium features</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <Button
              variant="destructive"
              onClick={() => setShowDeleteConfirm(true)}
              iconName="Trash2"
              iconPosition="left"
              className="w-full sm:w-auto"
            >
              I Want to Delete My Account
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-error/10 border border-error/20 rounded-lg p-4">
              <p className="text-sm font-body font-body-medium text-error mb-2">
                Type "DELETE MY ACCOUNT" to confirm:
              </p>
              <input
                type="text"
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e?.target?.value)}
                placeholder="DELETE MY ACCOUNT"
                className="w-full px-3 py-2 bg-surface border border-error/20 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-error focus:border-transparent"
              />
            </div>
            
            <div className="flex space-x-3">
              <Button
                variant="destructive"
                onClick={handleDeleteAccount}
                loading={isDeleting}
                disabled={deleteConfirmText !== 'DELETE MY ACCOUNT'}
                iconName="Trash2"
                iconPosition="left"
                className="flex-1"
              >
                {isDeleting ? 'Deleting Account...' : 'Delete My Account'}
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  setDeleteConfirmText('');
                }}
                iconName="X"
                iconPosition="left"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DataManagement;