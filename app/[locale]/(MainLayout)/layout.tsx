import Navbar from '@/components/layouts/Navbar';
import Footer from '@/components/footer/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='mx-auto flex min-h-screen w-full flex-col'>
      <div className='relative flex flex-col w-full min-h-[100vh]  '>
        <Navbar />
        {children}
        <Footer />
      </div>
    </div>
  );
}
