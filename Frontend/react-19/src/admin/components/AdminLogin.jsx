import { useState } from 'react';
import { login } from "../../services/authService";
import { useNavigate } from 'react-router-dom';

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, rgb(140, 138, 148), #00266d)',
    fontFamily: 'Arial, sans-serif',
    WebkitFontSmoothing: 'antialiased',
    textRendering: 'optimizeLegibility',
    overflow: 'hidden',
    padding: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
    padding: '40px',
    width: '400px',
    maxWidth: '100%',
    transition: 'all 0.5s ease',
    position: 'relative'
  },
  header: {
    color: '#333',
    fontSize: '26px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '30px',
    position: 'relative'
  },
  headerUnderline: {
    position: 'absolute',
    width: '60px',
    height: '4px',
    background: '#00266d',
    bottom: '-10px',
    left: '50%',
    transform: 'translateX(-50%)'
  },
  formGroup: {
    marginBottom: '25px',
    position: 'relative'
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    fontSize: '16px',
    border: 'none',
    borderBottom: '2px solid #ccc',
    outline: 'none',
    backgroundColor: 'transparent'
  },
  focusedInput: {
    borderBottom: '2px solid #00266d'
  },
  label: {
    position: 'absolute',
    left: '15px',
    top: '12px',
    fontSize: '16px',
    color: '#999',
    pointerEvents: 'none',
    transition: 'all 0.3s ease'
  },
  focusedLabel: {
    top: '-12px',
    left: '0',
    fontSize: '12px',
    color: '#00266d',
    fontWeight: 'bold'
  },
  button: {
    width: '100%',
    padding: '12px',
    border: 'none',
    borderRadius: '25px',
    background: '#00266d',
    color: 'white',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  buttonHover: {
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
    transform: 'translateY(-2px)'
  },
  fadeIn: {
    animation: 'fadeIn 0.5s ease forwards'
  }
};

export default function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [loginButtonHover, setLoginButtonHover] = useState(false);

  const emailActive = emailFocused || email.length > 0;
  const passwordActive = passwordFocused || password.length > 0;

  const handleLogin = async () => {
    try {
      const response = await login(email, password);
      navigate('/admin');
      console.log('Login success:', response);
      alert('Login successful!');
    } catch (error) {
      console.error('Login failed:', error.response?.data || error.message);
      alert('Login failed: ' + (error.response?.data?.error?.message || 'Check credentials.'));
    }
  };

  return (
    <div style={styles.container}>
      <div style={{ ...styles.card, ...styles.fadeIn }}>
        <h1 style={styles.header}>
          Admin Login
          <div style={styles.headerUnderline}></div>
        </h1>

        <div style={styles.formGroup}>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setEmailFocused(true)}
            onBlur={() => setEmailFocused(false)}
            style={{
              ...styles.input,
              ...(emailActive ? styles.focusedInput : {})
            }}
          />
          <label
            htmlFor="email"
            style={{
              ...styles.label,
              ...(emailActive ? styles.focusedLabel : {})
            }}
          >
            Email
          </label>
        </div>

        <div style={styles.formGroup}>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={() => setPasswordFocused(true)}
            onBlur={() => setPasswordFocused(false)}
            style={{
              ...styles.input,
              ...(passwordActive ? styles.focusedInput : {})
            }}
          />
          <label
            htmlFor="password"
            style={{
              ...styles.label,
              ...(passwordActive ? styles.focusedLabel : {})
            }}
          >
            Password
          </label>
        </div>

        <button
          onClick={handleLogin}
          onMouseEnter={() => setLoginButtonHover(true)}
          onMouseLeave={() => setLoginButtonHover(false)}
          style={{
            ...styles.button,
            ...(loginButtonHover ? styles.buttonHover : {})
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}
