import { Play, Bot, Dumbbell, TrendingUp } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="p-4 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900" data-testid="text-greeting">
            Olá, {user?.name || 'Usuário'}!
          </h1>
          <p className="text-gray-600">Vamos treinar hoje?</p>
        </div>
        <div className="w-12 h-12 bg-gray-300 rounded-full overflow-hidden">
          {user?.photoURL ? (
            <img 
              src={user.photoURL} 
              alt="Foto do usuário" 
              className="w-full h-full object-cover" 
              data-testid="img-avatar"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-primary/10">
              <span className="text-primary font-semibold text-lg">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Progresso da Semana</h2>
        <div className="flex items-center justify-between mb-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary" data-testid="text-weekly-workouts">0</div>
            <div className="text-sm text-gray-600">Treinos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-500" data-testid="text-weekly-minutes">0</div>
            <div className="text-sm text-gray-600">Minutos</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-500" data-testid="text-weekly-calories">0</div>
            <div className="text-sm text-gray-600">Calorias</div>
          </div>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-primary h-2 rounded-full w-0" data-testid="progress-bar"></div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <button 
          className="bg-primary text-white p-4 rounded-xl flex flex-col items-center hover:bg-primary/90 transition-colors"
          data-testid="button-start-workout"
        >
          <Play className="text-2xl mb-2" size={32} />
          <span className="font-semibold">Iniciar Treino</span>
        </button>
        <button 
          className="bg-white text-gray-700 p-4 rounded-xl flex flex-col items-center border border-gray-200 hover:bg-gray-50 transition-colors"
          data-testid="button-ai-personal"
        >
          <Bot className="text-2xl mb-2" size={32} />
          <span className="font-semibold">IA Personal</span>
        </button>
      </div>

      {/* Recent Workouts */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Treinos Recentes</h2>
        
        {/* Empty state */}
        <div className="text-center py-8">
          <Dumbbell className="mx-auto text-gray-400 mb-4" size={48} />
          <p className="text-gray-500" data-testid="text-no-workouts">
            Você ainda não tem treinos registrados
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Comece seu primeiro treino para ver o histórico aqui
          </p>
        </div>
      </div>
    </div>
  );
}
