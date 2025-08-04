import { App } from '@/types/app';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Video, 
  Mail, 
  Database, 
  Link, 
  Code, 
  ExternalLink, 
  Download, 
  Trash2,
  MoreVertical,
  Clock,
  Star,
  Users
} from 'lucide-react';
import { Link as RouterLink } from 'wouter';
import { formatDistanceToNow } from 'date-fns';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface AppCardProps {
  app: App;
  onDelete?: (appId: string) => void;
  onExport?: (appId: string) => void;
}

const getAppIcon = (appName: string) => {
  const name = appName.toLowerCase();
  if (name.includes('lead') || name.includes('scoring')) return BarChart3;
  if (name.includes('youtube') || name.includes('video') || name.includes('script')) return Video;
  if (name.includes('email') || name.includes('mail')) return Mail;
  if (name.includes('data') || name.includes('processor')) return Database;
  if (name.includes('webhook') || name.includes('api')) return Link;
  return Code;
};

const getGradient = (appName: string) => {
  const name = appName.toLowerCase();
  if (name.includes('lead') || name.includes('scoring')) return 'from-blue-500 to-purple-600';
  if (name.includes('youtube') || name.includes('video') || name.includes('script')) return 'from-red-500 to-pink-600';
  if (name.includes('email') || name.includes('mail')) return 'from-green-500 to-teal-600';
  if (name.includes('data') || name.includes('processor')) return 'from-indigo-500 to-blue-600';
  if (name.includes('webhook')) return 'from-yellow-500 to-orange-600';
  if (name.includes('api')) return 'from-purple-500 to-indigo-600';
  return 'from-gray-500 to-gray-600';
};

export default function AppCard({ app, onDelete, onExport }: AppCardProps) {
  const Icon = getAppIcon(app.name);
  const gradient = getGradient(app.name);
  
  const formatLastRun = (lastRun?: string) => {
    if (!lastRun) return 'Never run';
    try {
      return `Last run: ${formatDistanceToNow(new Date(lastRun), { addSuffix: true })}`;
    } catch {
      return 'Last run: Unknown';
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow duration-200" data-testid={`card-app-${app.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`h-10 w-10 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center`}>
              <Icon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground" data-testid={`text-app-name-${app.id}`}>
                {app.name}
              </h3>
              <Badge 
                variant={app.isDemo ? 'secondary' : app.isCommunity ? 'outline' : 'default'}
                data-testid={`badge-app-type-${app.id}`}
              >
                {app.isDemo ? 'Demo' : app.isCommunity ? 'Community' : 'Imported'}
              </Badge>
            </div>
          </div>
          {!app.isDemo && (onDelete || onExport) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  data-testid={`button-app-menu-${app.id}`}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onExport && (
                  <DropdownMenuItem onClick={() => onExport(app.id)} data-testid={`button-export-${app.id}`}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </DropdownMenuItem>
                )}
                {onDelete && (
                  <DropdownMenuItem 
                    onClick={() => onDelete(app.id)}
                    className="text-destructive"
                    data-testid={`button-delete-${app.id}`}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
        
        <p className="text-muted-foreground text-sm mb-4" data-testid={`text-app-description-${app.id}`}>
          {app.description || 'No description provided'}
        </p>

        {/* Community app metadata */}
        {app.isCommunity && (
          <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
            {app.author && (
              <span className="flex items-center">
                <Users className="h-3 w-3 mr-1" />
                by {app.author}
              </span>
            )}
            {app.rating && (
              <span className="flex items-center">
                <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
                {app.rating}
              </span>
            )}
            {app.downloads && (
              <span>
                {app.downloads.toLocaleString()} downloads
              </span>
            )}
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span data-testid={`text-last-run-${app.id}`}>
              {formatLastRun(app.lastRun)}
            </span>
          </div>
          <RouterLink href={`/apps/${app.id}`}>
            <Button size="sm" data-testid={`button-launch-${app.id}`}>
              Launch
              <ExternalLink className="ml-1 h-4 w-4" />
            </Button>
          </RouterLink>
        </div>
      </CardContent>
    </Card>
  );
}
