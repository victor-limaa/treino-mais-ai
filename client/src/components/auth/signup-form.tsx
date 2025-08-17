import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { LoadingSpinner } from '@/components/ui/loading-spinner';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { User, Bus } from 'lucide-react';

const signupSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter pelo menos 6 caracteres'),
  accountType: z.enum(['atleta', 'personal'], {
    required_error: 'Selecione o tipo de conta',
  }),
});

type SignupFormData = z.infer<typeof signupSchema>;

interface SignupFormProps {
  onShowLogin: () => void;
}

export function SignupForm({ onShowLogin }: SignupFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useAuth();
  const { toast } = useToast();

  const form = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      accountType: 'atleta',
    },
  });

  const selectedAccountType = form.watch('accountType');

  const onSubmit = async (data: SignupFormData) => {
    try {
      setIsLoading(true);
      await signup(data.email, data.password, data.name, data.accountType);
      toast({
        title: "Conta criada com sucesso",
        description: "Bem-vindo ao Treino+ AI!",
      });
    } catch (error) {
      toast({
        title: "Erro ao criar conta",
        description: error instanceof Error ? error.message : "Tente novamente mais tarde",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="name">Nome completo</Label>
        <Input
          id="name"
          type="text"
          placeholder="Seu nome"
          {...form.register('name')}
          data-testid="input-name"
        />
        {form.formState.errors.name && (
          <p className="text-sm text-destructive mt-1">
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="seu@email.com"
          {...form.register('email')}
          data-testid="input-email"
        />
        {form.formState.errors.email && (
          <p className="text-sm text-destructive mt-1">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      <div>
        <Label htmlFor="password">Senha</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...form.register('password')}
          data-testid="input-password"
        />
        {form.formState.errors.password && (
          <p className="text-sm text-destructive mt-1">
            {form.formState.errors.password.message}
          </p>
        )}
      </div>

      <div>
        <Label>Tipo de conta</Label>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <label 
            className={cn(
              "flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-colors",
              selectedAccountType === 'atleta' 
                ? "border-primary bg-primary/10" 
                : "border-gray-200 hover:border-primary/50"
            )}
          >
            <input
              type="radio"
              value="atleta"
              {...form.register('accountType')}
              className="sr-only"
              data-testid="radio-atleta"
            />
            <User className="text-2xl mb-2" size={32} />
            <span className="text-sm font-medium">Atleta</span>
          </label>

          <label 
            className={cn(
              "flex flex-col items-center p-4 border-2 rounded-lg cursor-pointer transition-colors",
              selectedAccountType === 'personal' 
                ? "border-primary bg-primary/10" 
                : "border-gray-200 hover:border-primary/50"
            )}
          >
            <input
              type="radio"
              value="personal"
              {...form.register('accountType')}
              className="sr-only"
              data-testid="radio-personal"
            />
            <Bus className="text-2xl mb-2" size={32} />
            <span className="text-sm font-medium">Personal</span>
          </label>
        </div>
        {form.formState.errors.accountType && (
          <p className="text-sm text-destructive mt-1">
            {form.formState.errors.accountType.message}
          </p>
        )}
      </div>

      <Button 
        type="submit" 
        className="w-full bg-primary hover:bg-primary/90"
        disabled={isLoading}
        data-testid="button-signup"
      >
        {isLoading ? <LoadingSpinner size="sm" /> : 'Criar conta'}
      </Button>

      <div className="text-center mt-4">
        <button 
          type="button"
          onClick={onShowLogin}
          className="text-primary text-sm hover:underline"
          data-testid="button-show-login"
        >
          Já tem uma conta? Entre aqui
        </button>
      </div>
    </form>
  );
}
