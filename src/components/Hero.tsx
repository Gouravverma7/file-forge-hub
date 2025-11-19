import { ArrowRight, FileText, Image, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-background via-muted/20 to-background py-20 md:py-32">
      {/* Decorative Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-72 w-72 rounded-full bg-secondary/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm font-medium text-foreground animate-fade-in">
            <Zap className="h-4 w-4 text-primary" />
            100+ Professional Tools in One Place
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in">
            All PDF & File Converter Tools{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              in One Place
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mb-10 text-lg text-muted-foreground md:text-xl animate-fade-in">
            Convert, compress, merge, edit, and manage PDF & image files effortlessly.
            <br className="hidden sm:block" />
            Professional tools for all your document needs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
            <Button
              size="lg"
              className="group bg-gradient-primary hover:shadow-glow transition-all duration-300 w-full sm:w-auto"
            >
              Start Converting
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto hover:bg-muted"
            >
              Explore All Tools
            </Button>
          </div>

          {/* Feature Cards */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            <div className="rounded-2xl bg-card border border-border p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary">
                <FileText className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">40+ PDF Tools</h3>
              <p className="text-sm text-muted-foreground">
                Complete PDF suite for all your document needs
              </p>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-secondary">
                <Image className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">Image Converter</h3>
              <p className="text-sm text-muted-foreground">
                Convert and manage images in 20+ formats
              </p>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary">
                <Zap className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">
                Process files instantly with zero waiting time
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
