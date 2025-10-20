import React, { useState } from 'react';
import { X, Check, AlertCircle, Info } from 'lucide-react';

// Button Component
const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  disabled = false,
  fullWidth = false 
}) => {
  const baseStyles = 'font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-2';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:bg-blue-300',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800 disabled:bg-gray-300',
    success: 'bg-green-600 text-white hover:bg-green-700 active:bg-green-800 disabled:bg-green-300',
    danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 disabled:bg-red-300',
    outline: 'bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:bg-blue-100 disabled:border-blue-300 disabled:text-blue-300',
    ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 active:bg-gray-200 disabled:text-gray-300'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  const widthClass = fullWidth ? 'w-full' : '';
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
};

// Card Component
const Card = ({ 
  children, 
  title, 
  subtitle,
  footer,
  image,
  variant = 'default',
  hoverable = false 
}) => {
  const variants = {
    default: 'bg-white border border-gray-200',
    elevated: 'bg-white shadow-lg',
    outlined: 'bg-white border-2 border-gray-300',
    filled: 'bg-gray-50 border border-gray-200'
  };
  
  const hoverClass = hoverable ? 'hover:shadow-xl hover:-translate-y-1 transition-all duration-300' : '';
  
  return (
    <div className={`rounded-lg overflow-hidden ${variants[variant]} ${hoverClass}`}>
      {image && (
        <div className="w-full h-48 overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-6">
        {title && (
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        )}
        {subtitle && (
          <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
        )}
        <div className="text-gray-700">
          {children}
        </div>
      </div>
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};

// Modal Component
const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footer,
  size = 'md',
  closeOnOverlay = true 
}) => {
  if (!isOpen) return null;
  
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };
  
  const handleOverlayClick = (e) => {
    if (closeOnOverlay && e.target === e.currentTarget) {
      onClose();
    }
  };
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
      onClick={handleOverlayClick}
    >
      <div className={`bg-white rounded-lg shadow-2xl w-full ${sizes[size]} max-h-[90vh] flex flex-col`}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
          {children}
        </div>
        
        {footer && (
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

// Demo Application
const ComponentLibraryDemo = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [alertModalOpen, setAlertModalOpen] = useState(false);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">React Components Library</h1>
        <p className="text-gray-600 mb-8">A collection of reusable, customizable components</p>
        
        {/* Buttons Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Buttons</h2>
          <Card variant="elevated">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Variants</h3>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="success"><Check size={16} />Success</Button>
                  <Button variant="danger">Danger</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">Sizes</h3>
                <div className="flex flex-wrap gap-3 items-center">
                  <Button size="sm">Small</Button>
                  <Button size="md">Medium</Button>
                  <Button size="lg">Large</Button>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-gray-600 mb-2">States</h3>
                <div className="flex flex-wrap gap-3">
                  <Button disabled>Disabled</Button>
                  <Button variant="outline" fullWidth>Full Width Button</Button>
                </div>
              </div>
            </div>
          </Card>
        </section>
        
        {/* Cards Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card 
              title="Default Card" 
              subtitle="Simple card with title"
              variant="default"
            >
              This is a basic card component with a title and content.
            </Card>
            
            <Card 
              title="Elevated Card" 
              subtitle="Card with shadow"
              variant="elevated"
              hoverable
            >
              This card has elevation and hover effects for a modern look.
            </Card>
            
            <Card 
              title="Card with Footer" 
              subtitle="Includes actions"
              variant="outlined"
              footer={
                <div className="flex gap-2">
                  <Button size="sm" variant="primary">Action</Button>
                  <Button size="sm" variant="ghost">Cancel</Button>
                </div>
              }
            >
              Cards can include footers with action buttons.
            </Card>
          </div>
        </section>
        
        {/* Modals Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Modals</h2>
          <Card variant="elevated">
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => setModalOpen(true)}>
                <Info size={16} />
                Open Basic Modal
              </Button>
              <Button variant="success" onClick={() => setSuccessModalOpen(true)}>
                <Check size={16} />
                Success Modal
              </Button>
              <Button variant="danger" onClick={() => setAlertModalOpen(true)}>
                <AlertCircle size={16} />
                Alert Modal
              </Button>
            </div>
          </Card>
        </section>
        
        {/* Modal Components */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Basic Modal"
          size="md"
          footer={
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button variant="primary" onClick={() => setModalOpen(false)}>Confirm</Button>
            </div>
          }
        >
          <p className="text-gray-700">
            This is a basic modal dialog. It can contain any content you need, including forms,
            images, or other components. Click outside the modal or press the X button to close.
          </p>
        </Modal>
        
        <Modal
          isOpen={successModalOpen}
          onClose={() => setSuccessModalOpen(false)}
          title="Success!"
          size="sm"
        >
          <div className="text-center py-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check size={32} className="text-green-600" />
            </div>
            <p className="text-gray-700">Your action was completed successfully!</p>
          </div>
          <div className="mt-6">
            <Button variant="success" fullWidth onClick={() => setSuccessModalOpen(false)}>
              Great!
            </Button>
          </div>
        </Modal>
        
        <Modal
          isOpen={alertModalOpen}
          onClose={() => setAlertModalOpen(false)}
          title="Warning"
          size="sm"
          closeOnOverlay={false}
        >
          <div className="text-center py-4">
            <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertCircle size={32} className="text-red-600" />
            </div>
            <p className="text-gray-700">Are you sure you want to proceed? This action cannot be undone.</p>
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="ghost" fullWidth onClick={() => setAlertModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="danger" fullWidth onClick={() => setAlertModalOpen(false)}>
              Confirm
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default ComponentLibraryDemo;