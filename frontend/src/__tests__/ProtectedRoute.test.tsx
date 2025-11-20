import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../AuthContext';
import { ProtectedRoute } from '../ProtectedRoute';

// NOTE: Initial auth state has no token, so should redirect to /login

describe('ProtectedRoute', () => {
  it('redirects unauthenticated user to login', () => {
    render(
      <AuthProvider>
        <MemoryRouter initialEntries={['/']}>
          <Routes>
            <Route path="/" element={<ProtectedRoute><div data-testid="secret">Secret</div></ProtectedRoute>} />
            <Route path="/login" element={<div data-testid="login">Login</div>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );
    expect(screen.queryByTestId('secret')).toBeNull();
    expect(screen.getByTestId('login')).toBeInTheDocument();
  });
});
