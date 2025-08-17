import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { LoginForm } from './login-form';
import { SignupForm } from './signup-form';
import { ForgotPasswordForm } from './forgot-password-form';

export function AuthScreen() {
  const [currentView, setCurrentView] = useState<'login' | 'signup' | 'forgot-password'>('login');

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col justify-center px-6 py-8">
        {currentView === 'login' && (
          <>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Dumbbell className="text-white text-2xl" size={32} />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Treino+ AI</h1>
              <p className="text-gray-600">Bem-vindo ao seu app de treino personalizado</p>
            </div>
            <LoginForm 
              onShowSignup={() => setCurrentView('signup')}
              onShowForgotPassword={() => setCurrentView('forgot-password')}
            />
          </>
        )}

        {currentView === 'signup' && (
          <>
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Criar Conta</h1>
              <p className="text-gray-600">Junte-se à comunidade Treino+ AI</p>
            </div>
            <SignupForm onShowLogin={() => setCurrentView('login')} />
          </>
        )}

        {currentView === 'forgot-password' && (
          <>
            <div className="text-center mb-8">
              <div className="text-4xl text-gray-400 mb-4">🔒</div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Recuperar Senha</h1>
              <p className="text-gray-600">Enviaremos um link para redefinir sua senha</p>
            </div>
            <ForgotPasswordForm onShowLogin={() => setCurrentView('login')} />
          </>
        )}
      </div>
    </div>
  );
}
