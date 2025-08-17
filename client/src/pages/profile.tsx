import { useState } from 'react';
import { Camera, Bell, Shield, HelpCircle, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { EditProfileForm } from '@/components/profile/edit-profile-form';
import { useToast } from '@/hooks/use-toast';

export default function Profile() {
  const [isEditMode, setIsEditMode] = useState(false);
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const handleLogout = async () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      try {
        await logout();
        toast({
          title: "Logout realizado",
          description: "Até logo!",
        });
      } catch (error) {
        toast({
          title: "Erro ao sair",
          description: "Tente novamente",
          variant: "destructive",
        });
      }
    }
  };

  if (isEditMode) {
    return <EditProfileForm onCancel={() => setIsEditMode(false)} />;
  }

  return (
    <div className="p-4 pb-20">
      {/* Profile Header */}
      <div className="text-center mb-8">
        <div className="relative inline-block mb-4">
          <div className="w-24 h-24 bg-gray-300 rounded-full overflow-hidden">
            {user?.photoURL ? (
              <img 
                src={user.photoURL} 
                alt="Foto do perfil" 
                className="w-full h-full object-cover"
                data-testid="img-profile-photo"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-primary/10">
                <span className="text-primary font-semibold text-2xl">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
            )}
          </div>
          <button className="absolute bottom-0 right-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary/90">
            <Camera size={16} />
          </button>
        </div>
        <h1 className="text-2xl font-bold text-gray-900" data-testid="text-user-name">
          {user?.name || 'Usuário'}
        </h1>
        <p className="text-gray-600 capitalize" data-testid="text-account-type">
          {user?.accountType === 'personal' ? 'Personal Trainer' : 'Atleta'}
        </p>
        <button 
          onClick={() => setIsEditMode(true)}
          className="text-primary text-sm mt-2 hover:underline"
          data-testid="button-edit-profile"
        >
          Editar Perfil
        </button>
      </div>

      {/* Stats */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Estatísticas</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary" data-testid="text-total-workouts">0</div>
            <div className="text-sm text-gray-600">Treinos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-500" data-testid="text-total-minutes">0</div>
            <div className="text-sm text-gray-600">Minutos</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-500" data-testid="text-current-streak">0</div>
            <div className="text-sm text-gray-600">Sequência</div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Conquistas</h2>
        <div className="grid grid-cols-3 gap-4">
          {/* Achievement placeholders */}
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-gray-400 text-xl">🏆</span>
            </div>
            <div className="text-xs text-gray-400">Primeiro Treino</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-gray-400 text-xl">🔥</span>
            </div>
            <div className="text-xs text-gray-400">7 Dias</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-2">
              <span className="text-gray-400 text-xl">⭐</span>
            </div>
            <div className="text-xs text-gray-400">Meta 30</div>
          </div>
        </div>
      </div>

      {/* Settings Menu */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
        <div className="divide-y divide-gray-100">
          <button 
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            data-testid="button-notifications"
          >
            <div className="flex items-center">
              <Bell className="text-gray-400 mr-4" size={20} />
              <span className="text-gray-900">Notificações</span>
            </div>
            <span className="text-gray-400">›</span>
          </button>
          <button 
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            data-testid="button-privacy"
          >
            <div className="flex items-center">
              <Shield className="text-gray-400 mr-4" size={20} />
              <span className="text-gray-900">Privacidade</span>
            </div>
            <span className="text-gray-400">›</span>
          </button>
          <button 
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            data-testid="button-help"
          >
            <div className="flex items-center">
              <HelpCircle className="text-gray-400 mr-4" size={20} />
              <span className="text-gray-900">Ajuda</span>
            </div>
            <span className="text-gray-400">›</span>
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors text-red-600"
            data-testid="button-logout"
          >
            <div className="flex items-center">
              <LogOut className="mr-4" size={20} />
              <span>Sair</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
