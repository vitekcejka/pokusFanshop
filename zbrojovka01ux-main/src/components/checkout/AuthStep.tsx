import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

export interface AuthUserData {
  firstName: string;
  lastName: string;
  email: string;
}

interface AuthStepProps {
  onAuthenticated: (userData: AuthUserData) => void;
}

type AuthMode = 'register' | 'login';

const AuthStep = ({ onAuthenticated }: AuthStepProps) => {
  const [mode, setMode] = useState<AuthMode>('register');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Register fields
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const handleRegister = async () => {
    setError('');

    if (!regFirstName.trim() || !regLastName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setError('Vyplňte prosím všechna povinná pole.');
      return;
    }

    if (!regEmail.includes('@')) {
      setError('Neplatná emailová adresa.');
      return;
    }

    if (regPassword.length < 6) {
      setError('Heslo musí mít alespoň 6 znaků.');
      return;
    }

    setLoading(true);

    try {
      const redirectUrl = `${window.location.origin}/`;

      const { data, error: signUpError } = await supabase.auth.signUp({
        email: regEmail.trim().toLowerCase(),
        password: regPassword,
        options: {
          emailRedirectTo: redirectUrl,
        },
      });

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError('Tento email je již registrován. Zkuste se přihlásit.');
        } else {
          setError(signUpError.message);
        }
        setLoading(false);
        return;
      }

      if (data.user) {
        // Create profile
        await supabase.from('profiles').insert({
          auth_id: data.user.id,
          first_name: regFirstName.trim(),
          last_name: regLastName.trim(),
          email: regEmail.trim().toLowerCase(),
        } as any);

        onAuthenticated({
          firstName: regFirstName.trim(),
          lastName: regLastName.trim(),
          email: regEmail.trim().toLowerCase(),
        });
      }
    } catch (err) {
      setError('Nastala neočekávaná chyba. Zkuste to prosím znovu.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    setError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setError('Vyplňte prosím email a heslo.');
      return;
    }

    setLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: loginEmail.trim().toLowerCase(),
        password: loginPassword,
      });

      if (signInError) {
        setError('Nesprávný email nebo heslo.');
        setLoading(false);
        return;
      }

      if (data.user) {
        // Fetch profile data
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('auth_id', data.user.id)
          .maybeSingle() as any;

        onAuthenticated({
          firstName: profile?.first_name || '',
          lastName: profile?.last_name || '',
          email: profile?.email || data.user.email || '',
        });
      }
    } catch (err) {
      setError('Nastala neočekávaná chyba. Zkuste to prosím znovu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Přihlášení</h2>

      {/* Tab Buttons */}
      <div className="flex rounded-2xl border border-border overflow-hidden">
        <button
          onClick={() => { setMode('register'); setError(''); }}
          className={cn(
            "flex-1 py-3 text-sm font-semibold transition-all",
            mode === 'register'
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          Vytvořit účet
        </button>
        <button
          onClick={() => { setMode('login'); setError(''); }}
          className={cn(
            "flex-1 py-3 text-sm font-semibold transition-all",
            mode === 'login'
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          )}
        >
          Přihlásit se
        </button>
      </div>

      {/* Error message */}
      {error && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-2xl p-3">
          <p className="text-sm text-destructive">{error}</p>
        </div>
      )}

      {/* Register Form */}
      {mode === 'register' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="reg-firstName">Jméno *</Label>
              <Input
                id="reg-firstName"
                value={regFirstName}
                onChange={(e) => setRegFirstName(e.target.value)}
                placeholder="Jan"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-lastName">Příjmení *</Label>
              <Input
                id="reg-lastName"
                value={regLastName}
                onChange={(e) => setRegLastName(e.target.value)}
                placeholder="Novák"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reg-email">Email *</Label>
            <Input
              id="reg-email"
              type="email"
              value={regEmail}
              onChange={(e) => setRegEmail(e.target.value)}
              placeholder="jan@email.cz"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reg-password">Heslo *</Label>
            <Input
              id="reg-password"
              type="password"
              value={regPassword}
              onChange={(e) => setRegPassword(e.target.value)}
              placeholder="Minimálně 6 znaků"
            />
          </div>

          <Button
            onClick={handleRegister}
            disabled={loading || !regFirstName.trim() || !regLastName.trim() || !regEmail.trim() || !regPassword.trim()}
            className="w-full h-14 text-lg font-bold"
            size="lg"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 animate-spin mr-2" /> REGISTRUJI...</>
            ) : (
              'VYTVOŘIT ÚČET A POKRAČOVAT'
            )}
          </Button>
        </div>
      )}

      {/* Login Form */}
      {mode === 'login' && (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="login-email">Email *</Label>
            <Input
              id="login-email"
              type="email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="jan@email.cz"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="login-password">Heslo *</Label>
            <Input
              id="login-password"
              type="password"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Vaše heslo"
            />
          </div>

          <Button
            onClick={handleLogin}
            disabled={loading || !loginEmail.trim() || !loginPassword.trim()}
            className="w-full h-14 text-lg font-bold"
            size="lg"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 animate-spin mr-2" /> PŘIHLAŠUJI...</>
            ) : (
              'PŘIHLÁSIT SE A POKRAČOVAT'
            )}
          </Button>
        </div>
      )}
    </div>
  );
};

export default AuthStep;
