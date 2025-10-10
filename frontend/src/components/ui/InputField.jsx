// frontend/src/components/ui/InputField.jsx
import React, { useState, useEffect } from 'react';

const InputField = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder = '',
  required = false,
  disabled = false,
  error = null,
  helperText = null,
  className = '',
  autoComplete = 'on',
  options = [],
  rows = 3,
  showPasswordToggle = false,
  // On retire onTogglePassword du parent, on gère en interne
}) => {
  // État interne pour la visibilité du mot de passe
  const [internalShowPassword, setInternalShowPassword] = useState(false);
  
  // Déterminer le type d'input final
  const getFinalInputType = () => {
    if (type === 'password' && showPasswordToggle) {
      return internalShowPassword ? 'text' : 'password';
    }
    return type;
  };

  // Gestionnaire interne pour toggle password
  const handleTogglePassword = (e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('🔐 Toggle password:', !internalShowPassword); // Debug
    setInternalShowPassword(prev => !prev);
  };

  // Styles corrigés avec focus sur la visibilité
  const baseStyles = {
    input: `
      w-full px-4 py-3 border-2 border-gray-300 rounded-lg
      bg-white text-black placeholder-gray-500
      focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100
      transition-all duration-200
      disabled:bg-gray-100 disabled:cursor-not-allowed
      ${error ? 'border-red-500' : ''}
      ${className}
    `.replace(/\s+/g, ' ').trim(),
    
    label: `block text-sm font-medium mb-2 ${error ? 'text-red-700' : 'text-gray-700'}`,
    error: `mt-1 text-sm text-red-600`,
    container: `mb-4`
  };

  // Rendu des différents types de champs
  const renderInput = () => {
    const finalType = getFinalInputType();
    
    switch (type) {
      case 'textarea':
        return (
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            rows={rows}
            className={baseStyles.input}
            style={{ color: '#000000', backgroundColor: '#ffffff' }}
          />
        );

      case 'select':
        return (
          <select
            name={name}
            value={value}
            onChange={onChange}
            required={required}
            disabled={disabled}
            className={baseStyles.input}
            style={{ color: '#000000', backgroundColor: '#ffffff' }}
          >
            <option value="">{placeholder}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'password':
        return (
          <div className="relative">
            <input
              type={finalType}
              name={name}
              value={value}
              onChange={onChange}
              placeholder={placeholder}
              required={required}
              disabled={disabled}
              autoComplete={autoComplete}
              className={baseStyles.input}
              style={{ 
                color: '#000000', 
                backgroundColor: '#ffffff',
                paddingRight: showPasswordToggle ? '3rem' : '1rem'
              }}
            />
            {showPasswordToggle && (
              <button
                type="button"
                onClick={handleTogglePassword}
                disabled={disabled}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 
                         text-gray-600 hover:text-gray-800 
                         p-2 rounded-lg transition-colors bg-transparent
                         focus:outline-none focus:ring-2 focus:ring-green-200"
                style={{ zIndex: 10 }}
                tabIndex={-1} // Empêche la tabulation sur ce bouton
              >
                {internalShowPassword ? '🙈' : '👁️'}
              </button>
            )}
          </div>
        );

      default:
        return (
          <input
            type={finalType}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            autoComplete={autoComplete}
            className={baseStyles.input}
            style={{ color: '#000000', backgroundColor: '#ffffff' }}
          />
        );
    }
  };

  return (
    <div className={baseStyles.container}>
      {label && (
        <label htmlFor={name} className={baseStyles.label}>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {renderInput()}
      
      {error && <div className={baseStyles.error}>{error}</div>}
      {helperText && !error && <div className="mt-1 text-sm text-gray-500">{helperText}</div>}
    </div>
  );
};

export default InputField;