import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { loginRequest, type LoginMode, type LoginPayload } from '../../services/LoginApi';
import { useAuth } from './User';
import './Login.css';

const TEXT = {
  signUp: { title: 'Create your account', button: 'Sign up' },
  signIn: { title: 'Sign in', button: 'Sign in' },
  forgot: { title: 'Reset your password', button: 'Send reset link' },
};

export function LoginPage({ mode }: { mode: LoginMode }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (payload: LoginPayload) => loginRequest(mode, payload),
    onSuccess: (data) => {
      if (mode === 'forgot') return;
      signIn({ name: data?.userName || name.trim(), avatarUrl: data?.avatarUrl ?? '', email: data?.userEmail ?? email.trim() });
      navigate('/');
    },
  });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    mutation.mutate({
      UserEmail: email.trim(),
      ...(mode === 'signUp' && { UserName: name.trim() }),
      ...(mode !== 'forgot' && { UserPassword: password }),
    });
  }

  return (
    <div className="login-card">
      <h1>{TEXT[mode].title}</h1>
      <form onSubmit={handleSubmit}>
        {mode === 'signUp' && (
          <label>
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"
              pattern=".*\S.*" required />
          </label>
        )}
        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            autoComplete="email" required />
        </label>
        {mode !== 'forgot' && (
          <label>
            Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'signUp' ? 'new-password' : 'current-password'}
              minLength={mode === 'signUp' ? 8 : undefined} required />
          </label>
        )}

        {mutation.isError && <p role="alert" className="login-error">{mutation.error.message}</p>}
        {mode === 'forgot' && mutation.isSuccess && (
          <p role="status">If that email has an account, a reset link is on its way.</p>
        )}

        <button type="submit" className="login-submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Please wait…' : TEXT[mode].button}
        </button>
      </form>

      <div className="login-links">
        {mode === 'signUp' && <Link to="/sign-in">I already have an account</Link>}
        {mode === 'signIn' && <Link to="/sign-up">Create an account</Link>}
        {mode !== 'forgot' && <Link to="/forgot-password">Reset password</Link>}
        {mode === 'forgot' && <Link to="/sign-in">Back to sign in</Link>}
      </div>
    </div>
  );
}
