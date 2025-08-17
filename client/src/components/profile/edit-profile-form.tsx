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
import { User, Bus, ArrowLeft, Camera } from 'lucide-react';

const editProfileSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  accountType: z.enum(['atleta', 'personal']),
});

type EditProfileFormData = z.infer<typeof editProfileSchema>;

interface EditProfileFormProps {
  onCancel: () => void;
}

export function EditProfileForm({ onCancel }: EditProfileFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { user, updateUserProfile } = useAuth();
  const { toast } = useToast();

  const form = useForm<EditProfileFormData>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      name: user?.name || '',
      accountType: user?.accountType || 'atleta',
    },
  });

  const selectedAccountType = form.watch('accountType');

  const onSubmit = async (data: EditProfileFormData) => {
    try {
      setIsLoading(true);
      await updateUserProfile(data);
      toast({
        title: "Perfil atualizado",
        description: "Suas informações foram salvas com sucesso",
      });
      onCancel();
    } catch (error) {
      toast({
        title: "Erro ao salvar",
        description: error instanceof Error ? error.message : "Tente novamente mais tarde",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 pb-20">
      <div className="flex items-center justify-between mb-6">
        <button 
          onClick={onCancel}
          className="text-primary"
          data-testid="button-back"
        >
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-gray-900">Editar Perfil</h1>
        <div></div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Profile Photo */}
        <div className="text-center">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 bg-gray-300 rounded-full overflow-hidden">
              {user?.photoURL ? (
                <img 
                  src={user.photoURL} 
                  alt="Foto do perfil" 
                  className="w-full h-full object-cover" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gray-200">
                  <User size={32} className="text-gray-400" />
                </div>
              )}
            </div>
            <button 
              type="button" 
              className="absolute bottom-0 right-0 bg-primary text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-primary/90"
              data-testid="button-change-photo"
            >
              <Camera size={16} />
            </button>
          </div>
        </div>

        {/* Form Fields */}
        <div>
          <Label htmlFor="name">Nome completo</Label>
          <Input
            id="name"
            type="text"
            {...form.register('name')}
            data-testid="input-edit-name"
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
            value={user?.email || ''}
            disabled
            className="bg-gray-50 cursor-not-allowed"
            data-testid="input-edit-email"
          />
          <p className="text-sm text-gray-500 mt-1">O email não pode ser alterado</p>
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
                data-testid="radio-edit-atleta"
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
                data-testid="radio-edit-personal"
              />
              <Bus className="text-2xl mb-2" size={32} />
              <span className="text-sm font-medium">Personal</span>
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex space-x-3">
          <Button 
            type="button" 
            variant="outline"
            onClick={onCancel}
            className="flex-1"
            data-testid="button-cancel"
          >
            Cancelar
          </Button>
          <Button 
            type="submit" 
            className="flex-1 bg-primary hover:bg-primary/90"
            disabled={isLoading}
            data-testid="button-save"
          >
            {isLoading ? <LoadingSpinner size="sm" /> : 'Salvar'}
          </Button>
        </div>
      </form>
    </div>
  );
}
