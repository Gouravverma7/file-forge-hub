import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ToolsSection from '@/components/ToolsSection';
import Footer from '@/components/Footer';

const Index = () => {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-background">
      <Navbar onSearch={setSearchQuery} />
      <main>
        <Hero />
        <ToolsSection searchQuery={searchQuery} />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
