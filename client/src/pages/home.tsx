import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Zap, 
  Upload, 
  CheckCircle, 
  Archive,
  Play,
  ArrowRight,
  Workflow,
  Globe,
  Sparkles
} from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Upload,
      title: 'Import n8n Workflows',
      description: 'Upload your JSON workflow files and transform them into interactive web applications instantly.',
      color: 'blue',
    },
    {
      icon: Globe,
      title: 'Interactive Web Apps',
      description: 'Generate beautiful, user-friendly interfaces that anyone can use to trigger your automations.',
      color: 'green',
    },
    {
      icon: Archive,
      title: 'Personal App Store',
      description: 'Organize and manage all your workflow applications in one centralized dashboard.',
      color: 'purple',
    },
  ];

  const demoApps = [
    {
      name: 'Lead Scoring Engine',
      description: 'Score potential customers based on multiple data points',
      icon: '📊',
    },
    {
      name: 'YouTube Script Generator',
      description: 'Create engaging video scripts with AI assistance',
      icon: '🎬',
    },
    {
      name: 'Cold Email Builder',
      description: 'Generate personalized outreach emails at scale',
      icon: '📧',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <div className="flex justify-center mb-8">
            <div className="h-20 w-20 bg-gradient-to-br from-primary to-primary/80 rounded-3xl flex items-center justify-center shadow-lg">
              <Zap className="h-10 w-10 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6" data-testid="text-hero-title">
            Autoflow Studio
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            Transform your n8n automation workflows into beautiful, interactive web applications
          </p>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            No backend required. No coding needed. Just upload your workflow JSON and create powerful web apps that anyone can use.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg" className="text-lg px-8 py-6" data-testid="button-create-first-app">
                <Sparkles className="mr-2 h-5 w-5" />
                Create Your First App
              </Button>
            </Link>
            <Link href="/store">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6" data-testid="button-browse-store">
                <Archive className="mr-2 h-5 w-5" />
                Browse App Store
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform complex automations into simple, user-friendly applications in three easy steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const colorClasses = {
              blue: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400',
              green: 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400',
              purple: 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400',
            };
            
            return (
              <Card key={index} className="relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className="flex justify-center mb-6">
                    <div className={`h-16 w-16 ${colorClasses[feature.color as keyof typeof colorClasses]} rounded-2xl flex items-center justify-center`}>
                      <Icon className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Demo Apps Preview */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">See It In Action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our demo applications to see how Autoflow Studio transforms workflows into powerful web apps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {demoApps.map((app, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-4">{app.icon}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{app.name}</h3>
                <p className="text-sm text-muted-foreground">{app.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/store">
            <Button variant="outline" size="lg" data-testid="button-try-demos">
              <Play className="mr-2 h-5 w-5" />
              Try Demo Apps
            </Button>
          </Link>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-muted/30 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Autoflow Studio?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">No Backend Required</h4>
              <p className="text-sm text-muted-foreground">Everything runs client-side for maximum security</p>
            </div>
            <div className="text-center">
              <Workflow className="h-8 w-8 text-blue-500 mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">Zero Coding</h4>
              <p className="text-sm text-muted-foreground">No programming knowledge required</p>
            </div>
            <div className="text-center">
              <Zap className="h-8 w-8 text-yellow-500 mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">Instant Deployment</h4>
              <p className="text-sm text-muted-foreground">Your apps are ready to use immediately</p>
            </div>
            <div className="text-center">
              <Globe className="h-8 w-8 text-purple-500 mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">Beautiful UI</h4>
              <p className="text-sm text-muted-foreground">Professional interfaces that users love</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Preview Section */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Start Building & Earning</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Monetize your automation workflows with our creator-friendly pricing model
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="text-center border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="text-4xl font-bold text-primary mb-2">$19</div>
                <div className="text-muted-foreground mb-4">/month</div>
                <h3 className="text-xl font-semibold mb-4">Platform Access</h3>
                <p className="text-muted-foreground">
                  Create unlimited apps, publish to our marketplace, and access all platform features
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-2 border-green-500/20">
              <CardContent className="p-8">
                <div className="text-4xl font-bold text-green-600 mb-2">20%</div>
                <div className="text-muted-foreground mb-4">commission</div>
                <h3 className="text-xl font-semibold mb-4">Revenue Share</h3>
                <p className="text-muted-foreground">
                  We handle payments and take 20% commission only when your apps generate sales
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/pricing">
              <Button variant="outline" size="lg" data-testid="button-view-pricing">
                View Full Pricing Details
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Upload your first n8n workflow and transform it into a beautiful web application in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/create">
              <Button size="lg" className="text-lg px-8 py-6" data-testid="button-get-started">
                Get Started Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6" data-testid="button-see-pricing">
                See Pricing
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}