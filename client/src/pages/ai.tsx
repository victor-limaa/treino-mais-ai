import { TrendingUp, Wand2, MessageCircle, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AI() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Análise de Progresso',
      description: 'Avaliação inteligente dos seus resultados',
      color: 'blue',
      action: 'Ver Análise'
    },
    {
      icon: Wand2,
      title: 'Treino Personalizado',
      description: 'Criação automática baseada no seu perfil',
      color: 'green',
      action: 'Gerar Treino'
    },
    {
      icon: MessageCircle,
      title: 'Chat com IA',
      description: 'Tire dúvidas sobre exercícios e nutrição',
      color: 'orange',
      action: 'Iniciar Chat'
    }
  ];

  return (
    <div className="p-4 pb-20">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Bot className="text-white" size={40} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">IA Personal</h1>
        <p className="text-gray-600">Seu treinador pessoal inteligente</p>
      </div>

      {/* AI Features */}
      <div className="space-y-4 mb-8">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 bg-${feature.color}-100 rounded-lg flex items-center justify-center mr-4`}>
                  <Icon className={`text-${feature.color}-500`} size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
              <Button 
                className="w-full bg-primary hover:bg-primary/90"
                data-testid={`button-${feature.title.toLowerCase().replace(' ', '-')}`}
              >
                {feature.action}
              </Button>
            </div>
          );
        })}
      </div>

      {/* Recent AI Suggestions */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6">
        <h3 className="font-semibold text-gray-900 mb-3">Sugestão da IA</h3>
        <p className="text-gray-700 mb-4" data-testid="text-ai-suggestion">
          "Para começar sua jornada fitness, recomendo iniciar com exercícios básicos de peso corporal. 
          Crie seu primeiro treino na aba 'Treinos' e defina uma meta semanal!"
        </p>
        <div className="flex space-x-3">
          <Button 
            variant="outline" 
            className="bg-white"
            data-testid="button-dismiss-suggestion"
          >
            Dispensar
          </Button>
          <Button 
            className="bg-primary hover:bg-primary/90"
            data-testid="button-apply-suggestion"
          >
            Aplicar
          </Button>
        </div>
      </div>
    </div>
  );
}
