export const metadata = {
  title: 'AMCA Frontend',
  description: 'Frontend mínimo para consumir la API NestJS',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body style={{ fontFamily: 'system-ui, Arial, sans-serif', margin: 0 }}>
        <header style={{ padding: 16, borderBottom: '1px solid #eee' }}>
          <h1 style={{ margin: 0, fontSize: 18 }}>AMCA Frontend</h1>
        </header>
        <main style={{ padding: 16, maxWidth: 960, margin: '0 auto' }}>{children}</main>
      </body>
    </html>
  );
}
