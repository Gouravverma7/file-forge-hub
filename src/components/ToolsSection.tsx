import { useState } from 'react';
import { tools, categories } from '@/data/tools';
import ToolCard from './ToolCard';
import { Button } from '@/components/ui/button';

interface ToolsSectionProps {
  searchQuery: string;
}

const ToolsSection = ({ searchQuery }: ToolsSectionProps) => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter tools based on search query and category
  const filteredTools = tools.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="tools" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Powerful Tools for Every Need
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Choose from our comprehensive collection of professional tools
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              className={
                selectedCategory === category.id
                  ? 'bg-gradient-primary hover:opacity-90'
                  : 'hover:bg-muted'
              }
            >
              {category.name}
              <span className="ml-2 rounded-full bg-background/20 px-2 py-0.5 text-xs">
                {category.count}
              </span>
            </Button>
          ))}
        </div>

        {/* Tools Grid */}
        {filteredTools.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-lg text-muted-foreground">
              No tools found matching "{searchQuery}". Try a different search term.
            </p>
          </div>
        )}

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="rounded-xl bg-card border border-border p-6 text-center">
            <div className="mb-2 text-3xl font-bold text-primary">100+</div>
            <div className="text-sm text-muted-foreground">Total Tools</div>
          </div>
          <div className="rounded-xl bg-card border border-border p-6 text-center">
            <div className="mb-2 text-3xl font-bold text-primary">40+</div>
            <div className="text-sm text-muted-foreground">PDF Tools</div>
          </div>
          <div className="rounded-xl bg-card border border-border p-6 text-center">
            <div className="mb-2 text-3xl font-bold text-primary">23+</div>
            <div className="text-sm text-muted-foreground">Image Tools</div>
          </div>
          <div className="rounded-xl bg-card border border-border p-6 text-center">
            <div className="mb-2 text-3xl font-bold text-primary">Fast</div>
            <div className="text-sm text-muted-foreground">Processing</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
