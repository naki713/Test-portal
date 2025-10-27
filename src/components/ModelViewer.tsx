import React from 'react';

// Model-viewer component type declaration
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        'auto-rotate'?: boolean;
        'camera-controls'?: boolean;
        'interaction-policy'?: 'allow-when-focused' | 'always';
        'reveal'?: string;
        'loading'?: 'eager' | 'lazy';
        'progress-bar'?: boolean;
        'interaction-prompt'?: boolean;
        'ar'?: boolean;
        'ar-modes'?: string;
        'environment-image'?: string;
        'skybox-image'?: string;
        'poster'?: string;
        'background-color'?: string;
        'exposure'?: number;
        'tone-mapping'?: string;
        'shadow-intensity'?: number;
        'shadow-softness'?: number;
        'min-camera-orbit'?: string;
        'max-camera-orbit'?: string;
        'camera-orbit'?: string;
        'camera-target'?: string;
        'field-of-view'?: string;
        'min-field-of-view'?: string;
        'max-field-of-view'?: string;
      };
    }
  }
}

interface ModelViewerProps {
  src: string;
  alt: string;
  autoRotate?: boolean;
  cameraControls?: boolean;
  loading?: 'eager' | 'lazy';
  interactionPolicy?: 'allow-when-focused' | 'always';
  scale?: number;
  className?: string;
  style?: React.CSSProperties;
}

export default function ModelViewer({
  src,
  alt,
  autoRotate = true,
  cameraControls = true,
  loading = 'lazy',
  interactionPolicy = 'allow-when-focused',
  scale = 1,
  className,
  style,
}: ModelViewerProps) {
  return React.createElement(
    'model-viewer' as any,
    {
      src: src,
      alt: alt,
      'auto-rotate': autoRotate,
      'camera-controls': cameraControls,
      'interaction-policy': interactionPolicy,
      loading: loading,
      className: className,
      style: style,
    },
    React.createElement(
      'div',
      {
        className: 'progress-bar hide',
        slot: 'progress-bar',
      },
      React.createElement('div', { className: 'update-bar' })
    )
  );
}
