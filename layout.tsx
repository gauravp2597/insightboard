import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/tailwind.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'InsightBoard — Business Analytics & Operations Dashboard',
  description:
    'InsightBoard gives operations managers a real-time view of revenue, user activity, and order pipeline from a single, scannable dashboard.',
  icons: {
    icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}

        <script type="module" async src="https://quality-cdn.dhiwise.com/rocket-web.js?_cfg=https%3A%2F%2Finsightboa6463back.dhiwise.co&_be=https%3A%2F%2Fquality-analytics.dhiwise.com&_v=0.1.17" />
        <script type="module" defer src="https://quality-cdn.dhiwise.com/rocket-shot.js?v=0.0.2" />
        <script type="module" defer src="https://quality-cdn.dhiwise.com/preview-collaborator.js?v=0.0.1" /></body>
    </html>
  );
}