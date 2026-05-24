import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TaskModal = ({ isOpen, onClose, task, onSave, mode = 'create' }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'work',
    priority: 'medium',
    dueDate: '',
    dueTime: '',
    subtasks: [],
    tags: []
  });

  const [newSubtask, setNewSubtask] = useState('');
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    if (task && mode === 'edit') {
      setFormData({
        title: task?.title || '',
        description: task?.description || '',
        category: task?.category || 'work',
        priority: task?.priority || 'medium',
        dueDate: task?.dueDate ? new Date(task.dueDate)?.toISOString()?.split('T')?.[0] : '',
        dueTime: task?.dueDate ? new Date(task.dueDate)?.toTimeString()?.slice(0, 5) : '',
        subtasks: task?.subtasks || [],
        tags: task?.tags || []
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'work',
        priority: 'medium',
        dueDate: '',
        dueTime: '',
        subtasks: [],
        tags: []
      });
    }
  }, [task, mode, isOpen]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addSubtask = () => {
    if (newSubtask?.trim()) {
      setFormData(prev => ({
        ...prev,
        subtasks: [...prev?.subtasks, {
          id: Date.now(),
          title: newSubtask?.trim(),
          completed: false
        }]
      }));
      setNewSubtask('');
    }
  };

  const removeSubtask = (subtaskId) => {
    setFormData(prev => ({
      ...prev,
      subtasks: prev?.subtasks?.filter(st => st?.id !== subtaskId)
    }));
  };

  const addTag = () => {
    if (newTag?.trim() && !formData?.tags?.includes(newTag?.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev?.tags, newTag?.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev?.tags?.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    const taskData = {
      ...formData,
      dueDate: formData?.dueDate && formData?.dueTime 
        ? new Date(`${formData.dueDate}T${formData.dueTime}`)?.toISOString()
        : formData?.dueDate 
        ? new Date(`${formData.dueDate}T23:59`)?.toISOString()
        : null,
      id: task?.id || Date.now(),
      completed: task?.completed || false,
      createdAt: task?.createdAt || new Date()?.toISOString(),
      updatedAt: new Date()?.toISOString()
    };

    onSave(taskData);
    onClose();
  };

  const categories = [
    { value: 'work', label: 'Work', icon: 'Briefcase' },
    { value: 'personal', label: 'Personal', icon: 'User' },
    { value: 'health', label: 'Health', icon: 'Heart' },
    { value: 'finance', label: 'Finance', icon: 'DollarSign' },
    { value: 'learning', label: 'Learning', icon: 'BookOpen' }
  ];

  const priorities = [
    { value: 'low', label: 'Low Priority', color: 'text-success' },
    { value: 'medium', label: 'Medium Priority', color: 'text-warning' },
    { value: 'high', label: 'High Priority', color: 'text-error' }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-modal bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-morphism rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-heading font-heading-semibold text-text-primary">
            {mode === 'edit' ? 'Edit Task' : 'Create New Task'}
          </h2>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="w-8 h-8"
          >
            <Icon name="X" size={18} className="text-text-secondary" />
          </Button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-6">
            {/* Title */}
            <Input
              label="Task Title"
              type="text"
              placeholder="Enter task title..."
              value={formData?.title}
              onChange={(e) => handleInputChange('title', e?.target?.value)}
              required
            />

            {/* Description */}
            <div className="space-y-2">
              <label className="text-sm font-body font-body-medium text-text-primary">
                Description
              </label>
              <textarea
                placeholder="Add task description..."
                value={formData?.description}
                onChange={(e) => handleInputChange('description', e?.target?.value)}
                rows={4}
                className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none"
              />
            </div>

            {/* Category & Priority */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-body font-body-medium text-text-primary">
                  Category
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {categories?.map((category) => (
                    <button
                      key={category?.value}
                      type="button"
                      onClick={() => handleInputChange('category', category?.value)}
                      className={`p-3 rounded-lg border transition-all duration-micro flex items-center space-x-2 ${
                        formData?.category === category?.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-surface text-text-secondary border-border hover:bg-muted'
                      }`}
                    >
                      <Icon name={category?.icon} size={16} />
                      <span className="text-sm font-caption font-caption-medium">{category?.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-body font-body-medium text-text-primary">
                  Priority
                </label>
                <div className="space-y-2">
                  {priorities?.map((priority) => (
                    <button
                      key={priority?.value}
                      type="button"
                      onClick={() => handleInputChange('priority', priority?.value)}
                      className={`w-full p-2 rounded-lg border transition-all duration-micro flex items-center space-x-2 ${
                        formData?.priority === priority?.value
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-surface text-text-secondary border-border hover:bg-muted'
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${
                        priority?.value === 'high' ? 'bg-error' :
                        priority?.value === 'medium' ? 'bg-warning' : 'bg-success'
                      }`}></div>
                      <span className="text-sm font-caption font-caption-medium">{priority?.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Due Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Due Date"
                type="date"
                value={formData?.dueDate}
                onChange={(e) => handleInputChange('dueDate', e?.target?.value)}
              />
              <Input
                label="Due Time"
                type="time"
                value={formData?.dueTime}
                onChange={(e) => handleInputChange('dueTime', e?.target?.value)}
              />
            </div>

            {/* Subtasks */}
            <div className="space-y-3">
              <label className="text-sm font-body font-body-medium text-text-primary">
                Subtasks
              </label>
              
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Add a subtask..."
                  value={newSubtask}
                  onChange={(e) => setNewSubtask(e?.target?.value)}
                  onKeyPress={(e) => e?.key === 'Enter' && (e?.preventDefault(), addSubtask())}
                  className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addSubtask}
                  iconName="Plus"
                  iconSize={16}
                >
                  Add
                </Button>
              </div>

              {formData?.subtasks?.length > 0 && (
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {formData?.subtasks?.map((subtask) => (
                    <div key={subtask?.id} className="flex items-center justify-between p-2 bg-surface rounded-lg border border-border">
                      <span className="text-sm text-text-primary">{subtask?.title}</span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeSubtask(subtask?.id)}
                        className="w-6 h-6"
                      >
                        <Icon name="X" size={12} className="text-error" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Tags */}
            <div className="space-y-3">
              <label className="text-sm font-body font-body-medium text-text-primary">
                Tags
              </label>
              
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Add a tag..."
                  value={newTag}
                  onChange={(e) => setNewTag(e?.target?.value)}
                  onKeyPress={(e) => e?.key === 'Enter' && (e?.preventDefault(), addTag())}
                  className="flex-1 px-3 py-2 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addTag}
                  iconName="Tag"
                  iconSize={16}
                >
                  Add
                </Button>
              </div>

              {formData?.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData?.tags?.map((tag) => (
                    <div key={tag} className="flex items-center space-x-1 px-2 py-1 bg-accent/20 text-accent border border-accent/30 rounded-full text-xs">
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="hover:bg-accent/30 rounded-full p-0.5 transition-colors duration-micro"
                      >
                        <Icon name="X" size={8} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="ghost"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="default"
            onClick={handleSubmit}
            iconName="Save"
            iconPosition="left"
            iconSize={16}
          >
            {mode === 'edit' ? 'Update Task' : 'Create Task'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;