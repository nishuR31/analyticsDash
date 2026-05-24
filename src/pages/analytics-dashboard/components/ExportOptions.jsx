import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExportOptions = ({ onExport }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [exportRange, setExportRange] = useState('current');
  const [includeCharts, setIncludeCharts] = useState(true);

  const exportFormats = [
    { id: 'pdf', label: 'PDF Report', icon: 'FileText', description: 'Comprehensive report with charts' },
    { id: 'csv', label: 'CSV Data', icon: 'Table', description: 'Raw data for analysis' },
    { id: 'json', label: 'JSON Export', icon: 'Code', description: 'Structured data format' }
  ];

  const exportRanges = [
    { id: 'current', label: 'Current View' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
    { id: 'quarter', label: 'This Quarter' },
    { id: 'year', label: 'This Year' },
    { id: 'all', label: 'All Time' }
  ];

  const handleExport = () => {
    const exportData = {
      format: exportFormat,
      range: exportRange,
      includeCharts,
      timestamp: new Date()?.toISOString()
    };
    
    onExport(exportData);
    setIsOpen(false);
    
    // Mock export process
    console.log('Exporting data:', exportData);
  };

  return (
    <div className="relative">
      <Button
        variant="outline"
        iconName="Download"
        iconPosition="left"
        onClick={() => setIsOpen(!isOpen)}
      >
        Export Data
      </Button>
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Export Modal */}
          <div className="absolute right-0 top-full mt-2 w-80 z-50 glass-morphism rounded-xl border border-border shadow-lg">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-heading font-heading-semibold text-text-primary">
                  Export Options
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>

              <div className="space-y-6">
                {/* Export Format */}
                <div>
                  <label className="block text-sm font-body font-body-medium text-text-primary mb-3">
                    Export Format
                  </label>
                  <div className="space-y-2">
                    {exportFormats?.map((format) => (
                      <label key={format?.id} className="flex items-start space-x-3 cursor-pointer">
                        <input
                          type="radio"
                          name="exportFormat"
                          value={format?.id}
                          checked={exportFormat === format?.id}
                          onChange={(e) => setExportFormat(e?.target?.value)}
                          className="mt-1 text-primary focus:ring-primary"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2">
                            <Icon name={format?.icon} size={16} className="text-text-secondary" />
                            <span className="text-sm font-body font-body-medium text-text-primary">
                              {format?.label}
                            </span>
                          </div>
                          <p className="text-xs text-text-secondary mt-1">
                            {format?.description}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Date Range */}
                <div>
                  <label className="block text-sm font-body font-body-medium text-text-primary mb-3">
                    Date Range
                  </label>
                  <select
                    value={exportRange}
                    onChange={(e) => setExportRange(e?.target?.value)}
                    className="w-full px-3 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                  >
                    {exportRanges?.map((range) => (
                      <option key={range?.id} value={range?.id}>
                        {range?.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Additional Options */}
                {exportFormat === 'pdf' && (
                  <div>
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={includeCharts}
                        onChange={(e) => setIncludeCharts(e?.target?.checked)}
                        className="text-primary focus:ring-primary"
                      />
                      <span className="text-sm font-body font-body-medium text-text-primary">
                        Include charts and visualizations
                      </span>
                    </label>
                  </div>
                )}

                {/* Export Button */}
                <div className="pt-4 border-t border-border">
                  <Button
                    variant="default"
                    fullWidth
                    iconName="Download"
                    iconPosition="left"
                    onClick={handleExport}
                  >
                    Export {exportFormat?.toUpperCase()}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ExportOptions;