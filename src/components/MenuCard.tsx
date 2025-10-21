import ModelViewer from './ModelViewer';

interface MenuCardProps {
  title: string;
  icon: string;
  description: string;
  modelSrc?: string;
  modelAlt?: string;
  loading?: 'eager' | 'lazy';
  className?: string;
  children?: React.ReactNode;
}

export default function MenuCard({
  title,
  icon,
  description,
  modelSrc,
  modelAlt,
  loading = 'lazy',
  className = '',
  children,
}: MenuCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer overflow-hidden ${className}`}>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
          <span className="text-xl mr-2">{icon}</span>
          {title}
        </h3>
        
        {modelSrc ? (
          <div className="h-32 mb-3 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
            <ModelViewer
              src={modelSrc}
              alt={modelAlt || `${title}用3Dモデル`}
              loading={loading}
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        ) : (
          children
        )}
        
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
}
