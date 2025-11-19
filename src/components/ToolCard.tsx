import * as LucideIcons from 'lucide-react';
import { Tool } from '@/data/tools';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard = ({ tool }: ToolCardProps) => {
  // Dynamically get the icon component
  const IconComponent = (LucideIcons as any)[tool.icon] || LucideIcons.FileText;

  return (
    <div className="group relative rounded-xl bg-card border border-border p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
      {/* Hover Gradient Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-300" />
      
      <div className="relative">
        {/* Icon */}
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-primary group-hover:shadow-glow transition-all duration-300">
          <IconComponent className="h-6 w-6 text-primary-foreground" />
        </div>

        {/* Content */}
        <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          {tool.name}
        </h3>
        <p className="text-sm text-muted-foreground">
          {tool.description}
        </p>

        {/* Hover Arrow */}
        <div className="mt-4 flex items-center text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-sm font-medium">Try now</span>
          <LucideIcons.ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  );
};

export default ToolCard;
