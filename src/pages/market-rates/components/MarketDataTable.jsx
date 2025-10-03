import React, { useState, useMemo } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const MarketDataTable = ({ marketData, onBookmark, onExport }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = React.useMemo(() => {
    let sortableData = [...marketData];
    if (sortConfig?.key) {
      sortableData?.sort((a, b) => {
        if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? -1 : 1;
        }
        if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
          return sortConfig?.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  }, [marketData, sortConfig]);

  const paginatedData = sortedData?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedData?.length / itemsPerPage);

  const getSortIcon = (columnKey) => {
    if (sortConfig?.key !== columnKey) {
      return <Icon name="ArrowUpDown" size={14} className="text-muted-foreground" />;
    }
    return sortConfig?.direction === 'asc' ? 
      <Icon name="ArrowUp" size={14} className="text-primary" /> : 
      <Icon name="ArrowDown" size={14} className="text-primary" />;
  };

  const getPriceChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getPriceChangeIcon = (change) => {
    if (change > 0) return 'ArrowUp';
    if (change < 0) return 'ArrowDown';
    return 'Minus';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-agricultural-sm">
      {/* Table Header */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
          <div>
            <h3 className="font-heading font-semibold text-lg text-foreground">
              Market Rates
            </h3>
            <p className="text-sm text-muted-foreground">
              {sortedData?.length} mandis showing current prices
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              iconName="Download"
              iconPosition="left"
            >
              Export
            </Button>
          </div>
        </div>
      </div>
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4 font-heading font-medium text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('mandi')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Mandi</span>
                  {getSortIcon('mandi')}
                </button>
              </th>
              <th className="text-left p-4 font-heading font-medium text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('crop')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Crop</span>
                  {getSortIcon('crop')}
                </button>
              </th>
              <th className="text-left p-4 font-heading font-medium text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('variety')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors"
                >
                  <span>Variety</span>
                  {getSortIcon('variety')}
                </button>
              </th>
              <th className="text-right p-4 font-heading font-medium text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('currentRate')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors ml-auto"
                >
                  <span>Current Rate</span>
                  {getSortIcon('currentRate')}
                </button>
              </th>
              <th className="text-right p-4 font-heading font-medium text-sm text-muted-foreground">
                <button
                  onClick={() => handleSort('previousRate')}
                  className="flex items-center space-x-1 hover:text-foreground transition-colors ml-auto"
                >
                  <span>Previous Rate</span>
                  {getSortIcon('previousRate')}
                </button>
              </th>
              <th className="text-right p-4 font-heading font-medium text-sm text-muted-foreground">
                Change
              </th>
              <th className="text-center p-4 font-heading font-medium text-sm text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((item, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="p-4">
                  <div>
                    <p className="font-body font-medium text-foreground">{item?.mandi}</p>
                    <p className="text-xs text-muted-foreground">{item?.district}</p>
                  </div>
                </td>
                <td className="p-4">
                  <p className="font-body text-foreground">{item?.crop}</p>
                </td>
                <td className="p-4">
                  <p className="font-body text-foreground">{item?.variety}</p>
                </td>
                <td className="p-4 text-right">
                  <p className="font-body font-semibold text-lg text-foreground">
                    ₹{item?.currentRate}
                  </p>
                  <p className="text-xs text-muted-foreground">per quintal</p>
                </td>
                <td className="p-4 text-right">
                  <p className="font-body text-muted-foreground">₹{item?.previousRate}</p>
                </td>
                <td className="p-4 text-right">
                  <div className={`flex items-center justify-end space-x-1 ${getPriceChangeColor(item?.change)}`}>
                    <Icon name={getPriceChangeIcon(item?.change)} size={14} />
                    <span className="font-body font-medium">
                      {item?.change > 0 ? '+' : ''}{item?.change}%
                    </span>
                  </div>
                </td>
                <td className="p-4 text-center">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onBookmark(item)}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <Icon name="Bookmark" size={16} />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="md:hidden">
        {paginatedData?.map((item, index) => (
          <div key={index} className="p-4 border-b border-border last:border-b-0">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-heading font-medium text-foreground">{item?.mandi}</h4>
                <p className="text-sm text-muted-foreground">{item?.district}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onBookmark(item)}
                className="text-muted-foreground hover:text-primary"
              >
                <Icon name="Bookmark" size={16} />
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Crop & Variety</p>
                <p className="font-body text-foreground">{item?.crop}</p>
                <p className="text-sm text-muted-foreground">{item?.variety}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">Current Rate</p>
                <p className="font-body font-semibold text-lg text-foreground">
                  ₹{item?.currentRate}
                </p>
                <p className="text-xs text-muted-foreground">per quintal</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
              <div>
                <p className="text-xs text-muted-foreground">Previous: ₹{item?.previousRate}</p>
              </div>
              <div className={`flex items-center space-x-1 ${getPriceChangeColor(item?.change)}`}>
                <Icon name={getPriceChangeIcon(item?.change)} size={14} />
                <span className="font-body font-medium text-sm">
                  {item?.change > 0 ? '+' : ''}{item?.change}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedData?.length)} of {sortedData?.length} results
            </p>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                iconName="ChevronLeft"
                iconPosition="left"
              >
                Previous
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "ghost"}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                      className="w-8 h-8"
                    >
                      {pageNum}
                    </Button>
                  );
                })}
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                iconName="ChevronRight"
                iconPosition="right"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarketDataTable;
