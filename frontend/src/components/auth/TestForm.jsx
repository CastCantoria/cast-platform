// frontend/src/components/auth/TestForm.jsx
import { useState } from 'react';

export const TestForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div style={{ 
      padding: '2rem', 
      background: 'white',
      border: '2px solid red',
      margin: '2rem'
    }}>
      <h3>🧪 TEST URGENT - Formulaire simple</h3>
      
      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Email TEST:
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Tapez ici pour tester..."
          style={{
            padding: '12px',
            border: '2px solid #333',
            borderRadius: '4px',
            width: '100%',
            fontSize: '16px',
            color: '#000000',
            backgroundColor: '#ffffff'
          }}
        />
        <p>Valeur: {email}</p>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mot de passe TEST:
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Tapez ici pour tester..."
          style={{
            padding: '12px',
            border: '2px solid #333',
            borderRadius: '4px',
            width: '100%',
            fontSize: '16px',
            color: '#000000',
            backgroundColor: '#ffffff'
          }}
        />
        <p>Valeur: {password}</p>
      </div>
    </div>
  );
};