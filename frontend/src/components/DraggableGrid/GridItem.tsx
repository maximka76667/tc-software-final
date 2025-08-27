import { ReactNode } from 'react';

interface GridItemProps {
  children: ReactNode;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
}

const GridItem = ({ children, title, className = '', style }: GridItemProps) => {
  return (
    <div 
      className={`bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden ${className}`}
      style={style}
    >
      {title && (
        <div className="grid-item-header bg-gray-50 px-4 py-2 border-b border-gray-200">
          <h3 className="text-sm font-medium text-gray-900 cursor-move">
            {title}
          </h3>
        </div>
      )}
      <div className="p-4 overflow-auto" style={{ height: title ? 'calc(100% - 45px)' : '100%' }}>
        {children}
      </div>
    </div>
  );
};

export default GridItem;