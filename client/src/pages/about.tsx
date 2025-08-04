import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Zap, 
  Upload, 
  CheckCircle, 
  Archive,
  Play,
  Shield,
  AlertTriangle,
  Plus,
  Eye
} from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Upload,
      title: 'Easy Import',
      description: 'Upload your n8n JSON workflows and instantly generate interactive web applications.',
      color: 'blue',
    },
    {
      icon: CheckCircle,
      title: 'No Backend Required',
      description: 'Everything runs client-side. Your workflows stay secure and accessible through their original webhook URLs.',
      color: 'green',
    },
    {
      icon: Archive,
      title: 'Personal App Store',
      description: 'Organize and manage all your workflow applications in one beautiful, accessible dashboard.',
      color: 'purple',
    },
  ];

  const demoApps = [
    {
      name: 'Lead Scoring Engine',
      description: 'Score potential customers based on multiple data points',
      href: '/apps/demo-lead-scoring',
    },
    {
      name: 'YouTube Script Generator',
      description: 'Create engaging video scripts with AI assistance',
      href: '/apps/demo-youtube-script',
    },
    {
      name: 'Cold Email Builder',
      description: 'Generate personalized outreach emails at scale',
      href: '/apps/demo-cold-email',
    },
  ];

  const securityFeatures = [
    'Client-side only operation',
    'No server-side data storage',
    'Direct webhook communication',
    'Local browser storage only',
  ];

  const limitations = [
    'CORS restrictions may apply',
    'Apps stored locally per device',
    'No user authentication system',
    'MVP feature set',
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="h-16 w-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Zap className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="text-page-title">
          About Autoflow Studio
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Transform your n8n automation workflows into beautiful, interactive web applications with zero backend complexity.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          const colorClasses = {
            blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
            green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
            purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
          };
          
          return (
            <div key={index} className="text-center">
              <div className={`h-12 w-12 ${colorClasses[feature.color as keyof typeof colorClasses]} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          );
        })}
      </div>

      {/* How It Works */}
      <Card className="mb-12">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">How It Works</h2>
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
                1
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Import Your Workflow</h3>
                <p className="text-muted-foreground">
                  Upload your n8n workflow JSON file. Autoflow Studio automatically extracts the webhook URL and analyzes the input parameters to create a dynamic form interface.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
                2
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Customize the Interface</h3>
                <p className="text-muted-foreground">
                  Configure input fields, labels, validation rules, and form layout. Make your workflow accessible to non-technical users with a beautiful, intuitive interface.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold text-sm">
                3
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Launch and Share</h3>
                <p className="text-muted-foreground">
                  Your app is ready! Users can fill out the form, trigger your n8n workflow, and see results in real-time. All data flows securely through your existing n8n infrastructure.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Demo Apps Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 rounded-xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-foreground mb-4 text-center">Try Our Demo Apps</h2>
        <p className="text-muted-foreground text-center mb-8">
          Explore how Autoflow Studio works with these interactive examples:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {demoApps.map((app, index) => (
            <Card key={index} className="bg-background">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">{app.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{app.description}</p>
                <Link href={app.href}>
                  <Button variant="ghost" size="sm" className="text-primary hover:text-primary" data-testid={`button-demo-${index}`}>
                    <Play className="h-4 w-4 mr-2" />
                    Try Demo
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Security & Limitations */}
      <Card className="mb-12">
        <CardContent className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">Security & Limitations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                <Shield className="h-5 w-5 mr-2" />
                Security Features
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                {securityFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3 flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Current Limitations
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                {limitations.map((limitation, index) => (
                  <li key={index} className="flex items-start">
                    <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 mr-2 flex-shrink-0" />
                    {limitation}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA Section */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
        <p className="text-muted-foreground mb-8">
          Create your first app from an n8n workflow and see the magic happen.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/create">
            <Button size="lg" data-testid="button-create-first-app">
              <Plus className="mr-2 h-5 w-5" />
              Create Your First App
            </Button>
          </Link>
          <Link href="/store">
            <Button variant="outline" size="lg" data-testid="button-browse-store">
              <Eye className="mr-2 h-5 w-5" />
              Browse App Store
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
