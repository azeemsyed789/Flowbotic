import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Plus, Download, Archive, CheckCircle, Zap, Users } from 'lucide-react';
import AppCard from '@/components/app-card';
import DeleteConfirmationModal from '@/components/delete-confirmation-modal';
import { getStoredApps, getAllApps, deleteApp, exportApp } from '@/utils/app-storage';
import { useToast } from '@/hooks/use-toast';
import { App } from '@/types/app';

export default function Dashboard() {
  const [apps, setApps] = useState<App[]>([]);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [appToDelete, setAppToDelete] = useState<App | null>(null);
  const [filter, setFilter] = useState<'all' | 'user' | 'demo' | 'community'>('all');
  const { toast } = useToast();

  useEffect(() => {
    setApps(getAllApps());
  }, []);

  const filteredApps = apps.filter(app => {
    if (filter === 'user') return !app.isDemo && !app.isCommunity;
    if (filter === 'demo') return app.isDemo;
    if (filter === 'community') return app.isCommunity;
    return true;
  });

  const userApps = apps.filter(app => !app.isDemo && !app.isCommunity);
  const communityApps = apps.filter(app => app.isCommunity);
  const activeWorkflows = userApps.length;
  const executionsToday = 24; // This would come from analytics in a real app

  const handleDeleteApp = (appId: string) => {
    const app = apps.find(a => a.id === appId);
    if (app && !app.isDemo && !app.isCommunity) {
      setAppToDelete(app);
      setDeleteModalOpen(true);
    }
  };

  const confirmDelete = () => {
    if (appToDelete) {
      deleteApp(appToDelete.id);
      setApps(getAllApps());
      toast({
        title: 'App deleted',
        description: `${appToDelete.name} has been deleted successfully.`,
      });
    }
    setDeleteModalOpen(false);
    setAppToDelete(null);
  };

  const handleExportApp = (appId: string) => {
    try {
      exportApp(appId);
      toast({
        title: 'App exported',
        description: 'Workflow JSON file has been downloaded.',
      });
    } catch (error) {
      toast({
        title: 'Export failed',
        description: error instanceof Error ? error.message : 'Failed to export app',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
              Your App Store
            </h1>
            <p className="mt-2 text-muted-foreground">
              Transform n8n workflows into interactive web applications
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Button variant="outline" data-testid="button-export-all">
              <Download className="mr-2 h-4 w-4" />
              Export All
            </Button>
            <Link href="/create">
              <Button data-testid="button-create-app">
                <Plus className="mr-2 h-4 w-4" />
                Create New App
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                  <Archive className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Apps</p>
                <p className="text-2xl font-semibold text-foreground" data-testid="text-total-apps">
                  {apps.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Active Workflows</p>
                <p className="text-2xl font-semibold text-foreground" data-testid="text-active-workflows">
                  {activeWorkflows}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
                  <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Community Apps</p>
                <p className="text-2xl font-semibold text-foreground" data-testid="text-community-apps">
                  {communityApps.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Apps Grid */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-foreground">Your Applications</h2>
          <div className="flex items-center space-x-2">
            <Button
              variant={filter === 'all' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('all')}
              data-testid="button-filter-all"
            >
              All
            </Button>
            <Button
              variant={filter === 'user' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('user')}
              data-testid="button-filter-user"
            >
              User Apps
            </Button>
            <Button
              variant={filter === 'demo' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('demo')}
              data-testid="button-filter-demo"
            >
              Demos
            </Button>
            <Button
              variant={filter === 'community' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setFilter('community')}
              data-testid="button-filter-community"
            >
              Community
            </Button>
          </div>
        </div>

        {filteredApps.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Archive className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">
                  {filter === 'user' ? 'No user apps yet' : 'No apps found'}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {filter === 'user' 
                    ? 'Import your first n8n workflow to get started.'
                    : 'Try adjusting your filters or import a new workflow.'
                  }
                </p>
                {filter === 'user' && (
                  <Link href="/create">
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Create App
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApps.map((app) => (
              <AppCard
                key={app.id}
                app={app}
                onDelete={!app.isDemo && !app.isCommunity ? handleDeleteApp : undefined}
                onExport={!app.isDemo && !app.isCommunity ? handleExportApp : undefined}
              />
            ))}
          </div>
        )}
      </div>

      <DeleteConfirmationModal
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        onConfirm={confirmDelete}
        appName={appToDelete?.name || ''}
      />
    </div>
  );
}
