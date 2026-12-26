import { Metadata } from 'next';
import Link from 'next/link';
import LoginForm from '@/components/auth/LoginForm';
import GuestGuard from '@/components/auth/GuestGuard';
import SectionTitle from '@/components/common/SectionTitle';

export const metadata: Metadata = {
  title: 'Login | Plazma Themes',
  description: 'Log in to your Plazma Themes account to order PrestaShop themes and modules and see your order history.',
  keywords: ["Plazma Themes login", "account sign in", "user login", "ecommerce template account"],
  alternates: {
    canonical: "/login",
  },
};

export default function LoginPage() {
  return (
    <GuestGuard>
      <div className="bg-white">
        <div
          className="hidden md:block w-full h-100 bg-cover bg-center bg-no-repeat relative"
          style={{ backgroundImage: 'url("/images/about-bg.png")' }}
        >
          <div className="absolute inset-0 bg-white/20" />
        </div>

        <div className="page-overlap-container-tall">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">

            <div className="w-full lg:w-5/12 flex flex-col gap-6 pt-4">
              <SectionTitle 
                title="Log In to Your Account" 
                align="left" 
                as="h1" 
                uppercase={false} 
                className="items-start!" 
              />
              <p className="text-theme-gray-600 text-[14.5px] leading-relaxed max-w-lg">
                Don&apos;t have an account yet? Create one to order themes and see your order history.
              </p>
              <div>
                <Link
                  href="/registration"
                  className="bg-(image:--theme-background-gradiant) text-white px-8 py-2.5 rounded-sm font-semibold text-sm hover:opacity-90 shadow-md transition-opacity inline-block"
                >
                  Create Account
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-7/12">
              <div className="page-card">
                <LoginForm />
              </div>
            </div>

          </div>
        </div>
      </div>
    </GuestGuard>
  );
}
