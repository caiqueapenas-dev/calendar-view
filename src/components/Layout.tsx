'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white">
              📅 Instagram Calendar
            </Link>
            <div className="flex space-x-4">
              <Link 
                href="/admin" 
                className={`px-4 py-2 rounded-lg transition-colors ${
                  pathname.startsWith('/admin') 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Admin
              </Link>
              <Link 
                href="/admin/clients" 
                className={`px-4 py-2 rounded-lg transition-colors ${
                  pathname === '/admin/clients' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Clientes
              </Link>
              <Link 
                href="/admin/import-clients" 
                className={`px-4 py-2 rounded-lg transition-colors ${
                  pathname === '/admin/import-clients' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Importar
              </Link>
              <Link 
                href="/admin/test-clients" 
                className={`px-4 py-2 rounded-lg transition-colors ${
                  pathname === '/admin/test-clients' 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Testar
              </Link>
              <Link 
                href="/client" 
                className={`px-4 py-2 rounded-lg transition-colors ${
                  pathname.startsWith('/client') 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                Cliente
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}