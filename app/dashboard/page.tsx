'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Edit, Trash2, Eye, Plus, FolderOpen } from 'lucide-react';
import { Portfolio } from '@/lib/types';
import { mockPortfolios } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPage() {
  const [portfolios, setPortfolios] = useState<Portfolio[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const saved = localStorage.getItem('portfolios');
    if (saved) {
      setPortfolios(JSON.parse(saved));
    } else {
      setPortfolios(mockPortfolios);
      localStorage.setItem('portfolios', JSON.stringify(mockPortfolios));
    }
  }, []);

  const handleEdit = (id: string) => {
    router.push(`/builder?id=${id}`);
  };

  const handleView = (id: string) => {
    toast({
      title: 'Preview',
      description: 'Opening portfolio preview...'
    });
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      const updated = portfolios.filter((p) => p.id !== deleteId);
      setPortfolios(updated);
      localStorage.setItem('portfolios', JSON.stringify(updated));
      toast({
        title: 'Deleted',
        description: 'Portfolio has been deleted successfully.'
      });
      setDeleteId(null);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
          <div>
            <h1 className="text-5xl font-bold mb-2">
              My <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-xl text-gray-400">
              Manage your portfolios and resumes
            </p>
          </div>
          <Button
            asChild
            size="lg"
            className="mt-4 md:mt-0 bg-blue-600 hover:bg-blue-700 glow"
          >
            <Link href="/builder">
              <Plus className="w-5 h-5 mr-2" />
              Create New
            </Link>
          </Button>
        </div>

        {portfolios.length === 0 ? (
          <Card className="glass p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 glow">
                <FolderOpen className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">No Portfolios Yet</h2>
              <p className="text-gray-400 mb-6">
                Start building your first stunning portfolio
              </p>
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 glow">
                <Link href="/builder">
                  <Plus className="w-5 h-5 mr-2" />
                  Create Portfolio
                </Link>
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolios.map((portfolio) => (
              <Card
                key={portfolio.id}
                className="glass glass-hover glow-hover overflow-hidden group"
              >
                <div className="relative aspect-video bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center overflow-hidden">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-3 text-2xl font-bold text-white">
                      {portfolio.personalInfo.name.charAt(0) || 'U'}
                    </div>
                    <h3 className="text-xl font-bold mb-1">
                      {portfolio.personalInfo.name || 'Untitled'}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {portfolio.personalInfo.title || 'No title'}
                    </p>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleView(portfolio.id)}
                      className="glass"
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleEdit(portfolio.id)}
                      className="glass"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(portfolio.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary">
                      {portfolio.templateId.replace('-', ' ')}
                    </Badge>
                    <span className="text-xs text-gray-400">
                      {formatDate(portfolio.updatedAt)}
                    </span>
                  </div>

                  <div className="flex gap-1">
                    <Button
                      onClick={() => handleEdit(portfolio.id)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700"
                      size="sm"
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      onClick={() => handleView(portfolio.id)}
                      variant="outline"
                      className="flex-1 glass glass-hover"
                      size="sm"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent className="glass">
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription className="text-gray-400">
                This action cannot be undone. This will permanently delete your portfolio.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="glass glass-hover">Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
