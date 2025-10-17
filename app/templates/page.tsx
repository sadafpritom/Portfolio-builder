'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Eye } from 'lucide-react';
import { mockTemplates } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function TemplatesPage() {
  const router = useRouter();
  const { toast } = useToast();

  const handleUseTemplate = (templateId: string) => {
    toast({
      title: 'Template Selected!',
      description: 'Redirecting to builder...'
    });
    setTimeout(() => {
      router.push(`/builder?template=${templateId}`);
    }, 500);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            Choose Your <span className="gradient-text">Template</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Select from our professionally designed templates and customize them to match your style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockTemplates.map((template) => (
            <Card
              key={template.id}
              className="glass glass-hover glow-hover overflow-hidden group"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="glass"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-2xl font-bold">{template.name}</h3>
                    <Badge variant="secondary" className="ml-2">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Popular
                    </Badge>
                  </div>
                  <p className="text-gray-400">{template.description}</p>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    onClick={() => handleUseTemplate(template.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 glow"
                  >
                    Use Template
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full glass glass-hover"
                    asChild
                  >
                    <Link href={`/templates/${template.id}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Card className="glass p-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              Can&apos;t decide? <span className="gradient-text">Start from scratch</span>
            </h2>
            <p className="text-gray-400 mb-6">
              Build your portfolio from the ground up with our flexible builder
            </p>
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 glow">
              <Link href="/builder">
                Start Building
              </Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
