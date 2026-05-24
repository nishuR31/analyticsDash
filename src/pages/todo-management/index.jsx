import React, { useState, useEffect, useMemo } from 'react';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import BottomTabNavigation from '../../components/ui/BottomTabNavigation';
import TaskCard from './components/TaskCard';
import FilterChips from './components/FilterChips';
import TaskModal from './components/TaskModal';
import BulkActions from './components/BulkActions';
import TaskStats from './components/TaskStats';

const TodoManagement = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [modalMode, setModalMode] = useState('create');
  const [sortBy, setSortBy] = useState('dueDate');
  const [sortOrder, setSortOrder] = useState('asc');
  const [activeFilters, setActiveFilters] = useState({
    status: 'all',
    priority: 'all',
    category: 'all',
    dueDate: 'all'
  });
  const [showStats, setShowStats] = useState(false);

  // Mock data initialization
  useEffect(() => {
    const mockTasks = [
      {
        id: 1,
        title: "Complete project proposal",
        description: "Finalize the Q1 project proposal with budget estimates and timeline. Include stakeholder feedback and risk assessment.",
        category: "work",
        priority: "high",
        dueDate: new Date(Date.now() + 86400000)?.toISOString(), // Tomorrow
        completed: false,
        createdAt: new Date(Date.now() - 172800000)?.toISOString(), // 2 days ago
        updatedAt: new Date()?.toISOString(),
        timeSpent: 3.5,
        subtasks: [
          { id: 101, title: "Research market trends", completed: true },
          { id: 102, title: "Create budget breakdown", completed: false },
          { id: 103, title: "Review with team", completed: false }
        ],
        completedSubtasks: 1,
        tags: ["urgent", "client-work"]
      },
      {
        id: 2,
        title: "Morning workout routine",
        description: "30-minute cardio session followed by strength training. Focus on upper body exercises today.",
        category: "health",
        priority: "medium",
        dueDate: new Date()?.toISOString(), // Today
        completed: true,
        createdAt: new Date(Date.now() - 86400000)?.toISOString(),
        updatedAt: new Date()?.toISOString(),
        timeSpent: 1.0,
        subtasks: [],
        completedSubtasks: 0,
        tags: ["fitness", "daily"]
      },
      {
        id: 3,
        title: "Review investment portfolio",
        description: "Analyze current portfolio performance and rebalance if necessary. Check quarterly reports.",
        category: "finance",
        priority: "medium",
        dueDate: new Date(Date.now() + 259200000)?.toISOString(), // 3 days from now
        completed: false,
        createdAt: new Date(Date.now() - 259200000)?.toISOString(),
        updatedAt: new Date()?.toISOString(),
        timeSpent: 0,
        subtasks: [
          { id: 201, title: "Download quarterly reports", completed: false },
          { id: 202, title: "Calculate returns", completed: false }
        ],
        completedSubtasks: 0,
        tags: ["investment", "quarterly"]
      },
      {
        id: 4,
        title: "Learn React Native basics",
        description: "Complete the first 3 chapters of React Native course. Practice with simple app examples.",
        category: "learning",
        priority: "low",
        dueDate: new Date(Date.now() + 604800000)?.toISOString(), // 1 week from now
        completed: false,
        createdAt: new Date(Date.now() - 86400000)?.toISOString(),
        updatedAt: new Date()?.toISOString(),
        timeSpent: 2.5,
        subtasks: [
          { id: 301, title: "Setup development environment", completed: true },
          { id: 302, title: "Complete Chapter 1", completed: true },
          { id: 303, title: "Complete Chapter 2", completed: false },
          { id: 304, title: "Complete Chapter 3", completed: false }
        ],
        completedSubtasks: 2,
        tags: ["skill-development", "mobile"]
      },
      {
        id: 5,
        title: "Plan weekend trip",
        description: "Research destinations, book accommodation, and create itinerary for the weekend getaway.",
        category: "personal",
        priority: "low",
        dueDate: new Date(Date.now() - 86400000)?.toISOString(), // Yesterday (overdue)
        completed: false,
        createdAt: new Date(Date.now() - 432000000)?.toISOString(),
        updatedAt: new Date()?.toISOString(),
        timeSpent: 1.5,
        subtasks: [],
        completedSubtasks: 0,
        tags: ["travel", "leisure"]
      },
      {
        id: 6,
        title: "Team standup meeting",
        description: "Daily standup with development team to discuss progress and blockers.",
        category: "work",
        priority: "high",
        dueDate: new Date()?.toISOString(), // Today
        completed: false,
        createdAt: new Date()?.toISOString(),
        updatedAt: new Date()?.toISOString(),
        timeSpent: 0,
        subtasks: [],
        completedSubtasks: 0,
        tags: ["meeting", "daily"]
      }
    ];

    setTasks(mockTasks);
  }, []);

  // Filter and sort tasks
  const filteredAndSortedTasks = useMemo(() => {
    let filtered = tasks?.filter(task => {
      // Status filter
      if (activeFilters?.status === 'completed' && !task?.completed) return false;
      if (activeFilters?.status === 'pending' && task?.completed) return false;
      if (activeFilters?.status === 'overdue' && (task?.completed || !task?.dueDate || new Date(task.dueDate) >= new Date())) return false;

      // Priority filter
      if (activeFilters?.priority !== 'all' && task?.priority !== activeFilters?.priority) return false;

      // Category filter
      if (activeFilters?.category !== 'all' && task?.category !== activeFilters?.category) return false;

      // Due date filter
      if (activeFilters?.dueDate !== 'all') {
        const now = new Date();
        const taskDate = task?.dueDate ? new Date(task.dueDate) : null;
        
        switch (activeFilters?.dueDate) {
          case 'today':
            if (!taskDate || taskDate?.toDateString() !== now?.toDateString()) return false;
            break;
          case 'tomorrow':
            const tomorrow = new Date(now);
            tomorrow?.setDate(tomorrow?.getDate() + 1);
            if (!taskDate || taskDate?.toDateString() !== tomorrow?.toDateString()) return false;
            break;
          case 'thisWeek':
            const weekEnd = new Date(now);
            weekEnd?.setDate(weekEnd?.getDate() + 7);
            if (!taskDate || taskDate > weekEnd) return false;
            break;
          case 'nextWeek':
            const nextWeekStart = new Date(now);
            nextWeekStart?.setDate(nextWeekStart?.getDate() + 7);
            const nextWeekEnd = new Date(now);
            nextWeekEnd?.setDate(nextWeekEnd?.getDate() + 14);
            if (!taskDate || taskDate < nextWeekStart || taskDate > nextWeekEnd) return false;
            break;
        }
      }

      return true;
    });

    // Sort tasks
    filtered?.sort((a, b) => {
      let aValue, bValue;

      switch (sortBy) {
        case 'title':
          aValue = a?.title?.toLowerCase();
          bValue = b?.title?.toLowerCase();
          break;
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          aValue = priorityOrder?.[a?.priority];
          bValue = priorityOrder?.[b?.priority];
          break;
        case 'dueDate':
          aValue = a?.dueDate ? new Date(a.dueDate) : new Date('2099-12-31');
          bValue = b?.dueDate ? new Date(b.dueDate) : new Date('2099-12-31');
          break;
        case 'created':
          aValue = new Date(a.createdAt);
          bValue = new Date(b.createdAt);
          break;
        default:
          return 0;
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [tasks, activeFilters, sortBy, sortOrder]);

  // Calculate task counts for filters
  const taskCounts = useMemo(() => {
    const counts = {
      all: tasks?.length,
      pending: tasks?.filter(t => !t?.completed)?.length,
      completed: tasks?.filter(t => t?.completed)?.length,
      overdue: tasks?.filter(t => !t?.completed && t?.dueDate && new Date(t.dueDate) < new Date())?.length,
      high: tasks?.filter(t => t?.priority === 'high')?.length,
      medium: tasks?.filter(t => t?.priority === 'medium')?.length,
      low: tasks?.filter(t => t?.priority === 'low')?.length,
      work: tasks?.filter(t => t?.category === 'work')?.length,
      personal: tasks?.filter(t => t?.category === 'personal')?.length,
      health: tasks?.filter(t => t?.category === 'health')?.length,
      finance: tasks?.filter(t => t?.category === 'finance')?.length,
      learning: tasks?.filter(t => t?.category === 'learning')?.length,
      today: tasks?.filter(t => t?.dueDate && new Date(t.dueDate)?.toDateString() === new Date()?.toDateString())?.length,
      tomorrow: tasks?.filter(t => {
        if (!t?.dueDate) return false;
        const tomorrow = new Date();
        tomorrow?.setDate(tomorrow?.getDate() + 1);
        return new Date(t.dueDate)?.toDateString() === tomorrow?.toDateString();
      })?.length,
      thisWeek: tasks?.filter(t => {
        if (!t?.dueDate) return false;
        const weekEnd = new Date();
        weekEnd?.setDate(weekEnd?.getDate() + 7);
        return new Date(t.dueDate) <= weekEnd;
      })?.length,
      nextWeek: tasks?.filter(t => {
        if (!t?.dueDate) return false;
        const nextWeekStart = new Date();
        nextWeekStart?.setDate(nextWeekStart?.getDate() + 7);
        const nextWeekEnd = new Date();
        nextWeekEnd?.setDate(nextWeekEnd?.getDate() + 14);
        const taskDate = new Date(t.dueDate);
        return taskDate >= nextWeekStart && taskDate <= nextWeekEnd;
      })?.length
    };
    return counts;
  }, [tasks]);

  // Task operations
  const handleToggleComplete = (taskId) => {
    setTasks(prev => prev?.map(task => 
      task?.id === taskId 
        ? { ...task, completed: !task?.completed, updatedAt: new Date()?.toISOString() }
        : task
    ));
  };

  const handleEditTask = (taskId) => {
    const task = tasks?.find(t => t?.id === taskId);
    setEditingTask(task);
    setModalMode('edit');
    setIsTaskModalOpen(true);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(prev => prev?.filter(task => task?.id !== taskId));
      setSelectedTasks(prev => prev?.filter(id => id !== taskId));
    }
  };

  const handleRescheduleTask = (taskId) => {
    const newDate = prompt('Enter new due date (YYYY-MM-DD):');
    if (newDate) {
      setTasks(prev => prev?.map(task => 
        task?.id === taskId 
          ? { ...task, dueDate: new Date(newDate)?.toISOString(), updatedAt: new Date()?.toISOString() }
          : task
      ));
    }
  };

  const handleSaveTask = (taskData) => {
    if (modalMode === 'edit') {
      setTasks(prev => prev?.map(task => 
        task?.id === taskData?.id ? taskData : task
      ));
    } else {
      setTasks(prev => [...prev, taskData]);
    }
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setModalMode('create');
    setIsTaskModalOpen(true);
  };

  // Selection operations
  const handleSelectTask = (taskId) => {
    setSelectedTasks(prev => 
      prev?.includes(taskId) 
        ? prev?.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const handleSelectAll = () => {
    if (selectedTasks?.length === filteredAndSortedTasks?.length) {
      setSelectedTasks([]);
    } else {
      setSelectedTasks(filteredAndSortedTasks?.map(task => task?.id));
    }
  };

  const handleBulkAction = (action, taskIds, value = null) => {
    switch (action) {
      case 'complete':
        setTasks(prev => prev?.map(task => 
          taskIds?.includes(task?.id) 
            ? { ...task, completed: true, updatedAt: new Date()?.toISOString() }
            : task
        ));
        break;
      case 'incomplete':
        setTasks(prev => prev?.map(task => 
          taskIds?.includes(task?.id) 
            ? { ...task, completed: false, updatedAt: new Date()?.toISOString() }
            : task
        ));
        break;
      case 'priority':
        setTasks(prev => prev?.map(task => 
          taskIds?.includes(task?.id) 
            ? { ...task, priority: value, updatedAt: new Date()?.toISOString() }
            : task
        ));
        break;
      case 'delete':
        if (window.confirm(`Are you sure you want to delete ${taskIds?.length} task(s)?`)) {
          setTasks(prev => prev?.filter(task => !taskIds?.includes(task?.id)));
        }
        break;
    }
    setSelectedTasks([]);
  };

  const sortOptions = [
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'title', label: 'Title' },
    { value: 'created', label: 'Created Date' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      <div className="flex">
        <BottomTabNavigation />
        
        <main className="flex-1 lg:ml-0">
          <div className="container mx-auto px-4 py-6 max-w-7xl">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h1 className="text-2xl lg:text-3xl font-heading font-heading-bold text-text-primary mb-2">
                  Task Management
                </h1>
                <p className="text-text-secondary font-body font-body-normal">
                  Organize, prioritize, and track your tasks efficiently
                </p>
              </div>
              
              <div className="flex items-center space-x-3 mt-4 lg:mt-0">
                <Button
                  variant="outline"
                  onClick={() => setShowStats(!showStats)}
                  iconName="BarChart3"
                  iconPosition="left"
                  iconSize={16}
                >
                  {showStats ? 'Hide Stats' : 'Show Stats'}
                </Button>
                
                <Button
                  variant="default"
                  onClick={handleCreateTask}
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={16}
                >
                  Add Task
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Stats */}
                {showStats && <TaskStats tasks={tasks} />}
                
                {/* Filters */}
                <div className="glass-morphism rounded-lg p-4 border border-border">
                  <FilterChips
                    activeFilters={activeFilters}
                    onFilterChange={setActiveFilters}
                    taskCounts={taskCounts}
                  />
                </div>
              </div>

              {/* Main Content */}
              <div className="lg:col-span-3">
                {/* Action Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 space-y-3 sm:space-y-0">
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSelectAll}
                      iconName={selectedTasks?.length === filteredAndSortedTasks?.length ? "CheckSquare" : "Square"}
                      iconPosition="left"
                      iconSize={14}
                    >
                      {selectedTasks?.length === filteredAndSortedTasks?.length ? 'Deselect All' : 'Select All'}
                    </Button>
                    
                    <span className="text-sm text-text-secondary">
                      {filteredAndSortedTasks?.length} task{filteredAndSortedTasks?.length !== 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e?.target?.value)}
                      className="px-3 py-1.5 bg-surface border border-border rounded-lg text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      {sortOptions?.map(option => (
                        <option key={option?.value} value={option?.value}>
                          {option?.label}
                        </option>
                      ))}
                    </select>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                      className="w-8 h-8"
                    >
                      <Icon 
                        name={sortOrder === 'asc' ? "ArrowUp" : "ArrowDown"} 
                        size={14} 
                        className="text-text-secondary" 
                      />
                    </Button>
                  </div>
                </div>

                {/* Task List */}
                <div className="space-y-4">
                  {filteredAndSortedTasks?.length === 0 ? (
                    <div className="glass-morphism rounded-lg p-12 text-center border border-border">
                      <Icon name="CheckSquare" size={48} className="text-text-secondary mx-auto mb-4" />
                      <h3 className="text-lg font-heading font-heading-semibold text-text-primary mb-2">
                        No tasks found
                      </h3>
                      <p className="text-text-secondary mb-6">
                        {Object.values(activeFilters)?.some(f => f !== 'all') 
                          ? 'Try adjusting your filters or create a new task.' :'Create your first task to get started with productivity tracking.'
                        }
                      </p>
                      <Button
                        variant="default"
                        onClick={handleCreateTask}
                        iconName="Plus"
                        iconPosition="left"
                        iconSize={16}
                      >
                        Create Task
                      </Button>
                    </div>
                  ) : (
                    filteredAndSortedTasks?.map(task => (
                      <TaskCard
                        key={task?.id}
                        task={task}
                        onToggleComplete={handleToggleComplete}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                        onReschedule={handleRescheduleTask}
                        isSelected={selectedTasks?.includes(task?.id)}
                        onSelect={handleSelectTask}
                      />
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      {/* Bulk Actions */}
      <BulkActions
        selectedTasks={selectedTasks}
        onBulkAction={handleBulkAction}
        onClearSelection={() => setSelectedTasks([])}
      />
      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        task={editingTask}
        onSave={handleSaveTask}
        mode={modalMode}
      />
      {/* Mobile Bottom Padding */}
      <div className="h-20 lg:hidden"></div>
    </div>
  );
};

export default TodoManagement;