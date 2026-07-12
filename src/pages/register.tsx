import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { AuthLayout } from '../layouts/AuthLayout';
import { Input } from '../components/ui/input';
import { PasswordInput } from '../components/ui/password-input';
import { Label } from '../components/ui/label';
import { Button } from '../components/ui/button';
import { supabase } from '../services/supabase';
import { Loader2, CheckCircle2 } from 'lucide-react';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 6) score += 20;
    if (pwd.length >= 10) score += 15;
    if (/[A-Z]/.test(pwd)) score += 20;
    if (/[a-z]/.test(pwd)) score += 15;
    if (/[0-9]/.test(pwd)) score += 15;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 15;
    return Math.min(score, 100);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          }
        }
      });

      if (signUpError) throw signUpError;
      
      setSuccess(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mendaftar.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Head>
        <title>Daftar | Notes App</title>
      </Head>
      
      {success ? (
        <div className="space-y-6 animate-in zoom-in-95 fade-in-0 duration-300">
          <div className="flex flex-col items-center text-center bg-surface-strong rounded-xl p-8">
            <div className="w-16 h-16 rounded-full bg-semantic-success/10 flex items-center justify-center mb-4">
              <CheckCircle2 className="w-8 h-8 text-semantic-success" />
            </div>
            <h3 className="text-lg font-semibold text-ink mb-2">Pendaftaran Berhasil</h3>
            <p className="text-sm text-body">
              Silakan periksa kotak masuk email Anda untuk verifikasi. Jika sudah terverifikasi, silakan masuk.
            </p>
          </div>
          <Link href="/login" className="block text-center font-semibold text-ink hover:underline text-sm">
            Menuju halaman Masuk →
          </Link>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-semantic-error/10 text-semantic-error p-3 rounded-md text-sm border border-semantic-error/30">
              {error}
            </div>
          )}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-body">Nama Lengkap</Label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email-address" className="text-body">Email</Label>
              <Input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="nama@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-body">Kata Sandi <span className="text-muted-soft font-normal">(Min. 6 karakter)</span></Label>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="new-password"
                required
                minLength={6}
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordStrength(calculateStrength(e.target.value));
                }}
              />
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1 h-1">
                    <div className={`flex-1 rounded-full transition-all ${
                      passwordStrength < 30 ? 'bg-semantic-error' : passwordStrength < 60 ? 'bg-muted' : 'bg-semantic-success'
                    }`} />
                    <div className={`flex-1 rounded-full transition-all ${passwordStrength >= 30 ? (
                      passwordStrength < 60 ? 'bg-muted' : 'bg-semantic-success'
                    ) : 'bg-hairline'}`} />
                    <div className={`flex-1 rounded-full transition-all ${passwordStrength >= 60 ? (
                      passwordStrength < 85 ? 'bg-muted' : 'bg-semantic-success'
                    ) : 'bg-hairline'}`} />
                    <div className={`flex-1 rounded-full transition-all ${passwordStrength >= 85 ? 'bg-semantic-success' : 'bg-hairline'}`} />
                  </div>
                  <p className={`text-xs ${
                    passwordStrength < 30 ? 'text-semantic-error' : passwordStrength < 60 ? 'text-muted' : 'text-semantic-success'
                  }`}>
                    {passwordStrength < 30 ? 'Lemah' : passwordStrength < 60 ? 'Sedang' : passwordStrength < 85 ? 'Kuat' : 'Sangat Kuat'}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Memproses...' : 'Daftar Akun'}
            </Button>
          </div>
          
          <div className="text-center text-sm text-body pt-2">
            Sudah punya akun?{' '}
            <Link href="/login" className="font-semibold text-ink hover:underline">
              Masuk di sini
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
