import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register, resetPassword } from '../services/authService';


const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, rgb(140, 138, 148), #00266d)',
    fontFamily: 'Arial, sans-serif',
    perspective: '1000px',
    overflow: 'hidden',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 15px 25px rgba(0,0,0,0.1)',
    padding: '40px',
    width: '400px',
    maxWidth: '90%',
    transition: 'all 0.5s ease',
    position: 'relative',
  },
  header: {
    color: '#333',
    fontSize: '24px',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: '30px',
    position: 'relative',
  },
  headerUnderline: {
    content: "''",
    position: 'absolute',
    width: '60px',
    height: '4px',
    background: '#00266d',
    bottom: '-10px',
    left: '50%',
    transform: 'translateX(-50%)',
  },
  formGroup: {
    marginBottom: '25px',
    position: 'relative',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    fontSize: '16px',
    border: 'none',
    borderBottom: '2px solid #ddd',
    outline: 'none',
    transition: 'all 0.3s ease',
    backgroundColor: 'transparent',
  },
  focusedInput: {
    borderBottom: '2px solid #6e8efb',
  },
  label: {
    position: 'absolute',
    left: '15px',
    top: '12px',
    fontSize: '16px',
    color: '#999',
    pointerEvents: 'none',
    transition: 'all 0.3s ease',
  },
  focusedLabel: {
    top: '-12px',
    left: '0',
    fontSize: '12px',
    color: '#6e8efb',
    fontWeight: 'bold',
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
    transition: 'all 0.3s ease',
    marginBottom: '20px',
  },
  switchText: {
    textAlign: 'center',
    color: '#666',
    marginTop: '20px',
  },
  link: {
    color: '#6e8efb',
    textDecoration: 'none',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  adminButton: {
    backgroundColor: '#001a4d',
    color: 'white',
    padding: '12px 20px',
    border: 'none',
    borderRadius: '30px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    marginTop: '15px',
  },
  errorBox: {
    backgroundColor: '#ffe5e5',
    color: '#d8000c',
    padding: '10px 15px',
    borderRadius: '5px',
    fontSize: '14px',
    marginBottom: '15px',
    textAlign: 'center',
  }
};

export default function AuthFlow() {
  const [currentView, setCurrentView] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState('');
  const [signupError, setSignupError] = useState('');
  const navigate = useNavigate();
  const [resetEmail, setResetEmail] = useState('');
const [resetPasswordInput, setResetPasswordInput] = useState('');
const [resetError, setResetError] = useState('');
const [resetSuccess, setResetSuccess] = useState('');


  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPassword = (password) => password.length >= 8;

  const handleLogin = async () => {
    let validationErrors = {};
    setLoginError('');

    if (!isValidEmail(email)) validationErrors.email = 'Enter a valid email address';
    if (!isValidPassword(password)) validationErrors.password = 'Password must be at least 8 characters';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      const response = await login(email, password);
      localStorage.setItem("userInfo", JSON.stringify(response));
      navigate("/");
    } catch (error) {
      setLoginError(error.response?.data?.error?.message || 'Invalid email or password.');
    }
  };
const handleResetPassword = async () => {
  let validationErrors = {};
  setResetError('');
  setResetSuccess('');

  if (!isValidEmail(resetEmail)) validationErrors.email = 'Enter a valid email address';
  if (!isValidPassword(resetPasswordInput)) validationErrors.password = 'Password must be at least 8 characters';

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    await resetPassword(resetEmail, resetPasswordInput);
    setResetSuccess('Password has been reset successfully. Please log in.');
    setResetEmail('');
    setResetPasswordInput('');
  } catch (error) {
    setResetError(error.response?.data?.error?.message || 'Error resetting password.');
  }
};
const resetView = (
  <div style={styles.card}>
    <h1 style={styles.header}>Reset Password<div style={styles.headerUnderline}></div></h1>

    {resetError && <div style={styles.errorBox}>{resetError}</div>}
    {resetSuccess && <div style={{ ...styles.errorBox, backgroundColor: '#e5ffe5', color: '#007500' }}>{resetSuccess}</div>}

    <div style={styles.formGroup}>
      <input
        type="email"
        value={resetEmail}
        onChange={(e) => setResetEmail(e.target.value)}
        style={styles.input}
        placeholder="Email"
      />
      {errors.email && <p style={{ color: 'red', fontSize: '13px' }}>{errors.email}</p>}
    </div>

    <div style={styles.formGroup}>
      <input
        type="password"
        value={resetPasswordInput}
        onChange={(e) => setResetPasswordInput(e.target.value)}
        style={styles.input}
        placeholder="New Password"
      />
      {errors.password && <p style={{ color: 'red', fontSize: '13px' }}>{errors.password}</p>}
    </div>

    <button onClick={handleResetPassword} style={styles.button}>Reset Password</button>

    <div style={styles.switchText}>
      Go back to{' '}
      <span onClick={() => switchView('login')} style={styles.link}>Login</span>
    </div>
  </div>
);

  const handleSignup = async () => {
    let validationErrors = {};
    setSignupError('');

    if (name.trim() === '') validationErrors.name = 'Name is required';
    if (!isValidEmail(email)) validationErrors.email = 'Enter a valid email address';
    if (!isValidPassword(password)) validationErrors.password = 'Password must be at least 8 characters';

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await register({ name, email, password });
      switchView('login');
    } catch (error) {
      setSignupError(error.response?.data?.error?.message || 'Something went wrong. Please try again.');
    }
  };

  const switchView = (newView) => {
    setErrors({});
    setLoginError('');
    setSignupError('');
    setCurrentView(newView);
  };

  const loginView = (
    
    <div style={styles.card}>
      <h1 style={styles.header}>Login<div style={styles.headerUnderline}></div></h1>

      {loginError && <div style={styles.errorBox}>{loginError}</div>}

      <div style={styles.formGroup}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          placeholder="Email"
        />
        {errors.email && <p style={{ color: 'red', fontSize: '13px' }}>{errors.email}</p>}
      </div>

      <div style={styles.formGroup}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          placeholder="Password"
        />
        {errors.password && <p style={{ color: 'red', fontSize: '13px' }}>{errors.password}</p>}
      </div>

      <button onClick={handleLogin} style={styles.button}>Login</button>

      <div style={styles.switchText}>
        New user?{' '}
        <span onClick={() => switchView('signup')} style={styles.link}>Sign up</span>
      </div>
      <div style={styles.switchText}>
  <span onClick={() => switchView('reset')} style={styles.link}>Forgot Password?</span>
</div>


      <div style={{ textAlign: 'center' }}>
        <button onClick={() => navigate('/admin/login')} style={styles.adminButton}>
          Login as Admin
        </button>
      </div>
    </div>
  );

  const signupView = (
    <div style={styles.card}>
      <h1 style={styles.header}>Sign Up<div style={styles.headerUnderline}></div></h1>

      {signupError && <div style={styles.errorBox}>{signupError}</div>}

      <div style={styles.formGroup}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          placeholder="Full Name"
        />
        {errors.name && <p style={{ color: 'red', fontSize: '13px' }}>{errors.name}</p>}
      </div>

      <div style={styles.formGroup}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          placeholder="Email"
        />
        {errors.email && <p style={{ color: 'red', fontSize: '13px' }}>{errors.email}</p>}
      </div>

      <div style={styles.formGroup}>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          placeholder="Password"
        />
        {errors.password && <p style={{ color: 'red', fontSize: '13px' }}>{errors.password}</p>}
      </div>

      <button onClick={handleSignup} style={styles.button}>Sign Up</button>

      <div style={styles.switchText}>
        Already have an account?{' '}
        <span onClick={() => switchView('login')} style={styles.link}>Login</span>
      </div>
    </div>
  );

return (
  <div style={styles.container}>
    {currentView === 'login' ? loginView :
     currentView === 'signup' ? signupView :
     resetView}
  </div>
);
}
