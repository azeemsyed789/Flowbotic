import { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { 
  Zap, 
  Info, 
  CheckCircle, 
  Loader2, 
  AlertCircle,
  Clock,
  BarChart3,
  Video,
  Mail,
  Database,
  Link,
  Code
} from 'lucide-react';
import { getAppById, updateAppLastRun } from '@/utils/app-storage';
import { useToast } from '@/hooks/use-toast';
import { App, InputField, WorkflowExecution } from '@/types/app';
import { formatDistanceToNow } from 'date-fns';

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

// Demo response data for lead scoring
const getDemoResponse = (appId: string, formData: Record<string, any>) => {
  if (appId === 'demo-lead-scoring') {
    return {
      leadScore: 87,
      breakdown: {
        companySize: 25,
        industryMatch: 20,
        engagement: 22,
        contactQuality: 20
      },
      recommendation: "High Priority",
      nextAction: "immediate_outreach",
      confidence: 0.91
    };
  }
  
  if (appId === 'demo-youtube-script') {
    return {
      script: "Here's your generated YouTube script based on the topic and audience...",
      estimatedDuration: "5-8 minutes",
      keyPoints: ["Hook", "Problem", "Solution", "Call to Action"],
      suggestedThumbnail: "Bold text with contrasting colors"
    };
  }
  
  if (appId === 'demo-cold-email') {
    return {
      subject: `${formData.prospectName}, let's connect about ${formData.companyName}`,
      emailBody: `Hi ${formData.prospectName},\n\nI noticed that ${formData.companyName} is...\n\nBest regards`,
      personalizationScore: 85,
      deliverabilityScore: 92
    };
  }
  
  return { message: "Demo execution completed successfully", data: formData };
};

export default function AppRunner() {
  const [match, params] = useRoute('/apps/:id');
  const { toast } = useToast();
  
  const [app, setApp] = useState<App | null>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [execution, setExecution] = useState<WorkflowExecution>({ status: 'loading' });
  const [hasExecuted, setHasExecuted] = useState(false);

  useEffect(() => {
    if (params?.id) {
      const foundApp = getAppById(params.id);
      if (foundApp) {
        setApp(foundApp);
        setExecution({ status: 'loading' });
        
        // Initialize form data with default values
        const initialData: Record<string, any> = {};
        foundApp.inputSchema.forEach(field => {
          if (field.defaultValue) {
            initialData[field.name] = field.defaultValue;
          }
        });
        setFormData(initialData);
      } else {
        toast({
          title: 'App not found',
          description: 'The requested application could not be found.',
          variant: 'destructive',
        });
      }
    }
  }, [params?.id, toast]);

  const handleInputChange = (fieldName: string, value: any) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const executeWorkflow = async (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!app) return;

    // Validate required fields
    const missingFields = app.inputSchema
      .filter(field => field.required && !formData[field.name])
      .map(field => field.label);

    if (missingFields.length > 0) {
      toast({
        title: 'Missing required fields',
        description: `Please fill in: ${missingFields.join(', ')}`,
        variant: 'destructive',
      });
      return;
    }

    setExecution({ status: 'loading' });
    setHasExecuted(true);

    if (app.isDemo) {
      // Simulate demo execution
      setTimeout(() => {
        const demoResponse = getDemoResponse(app.id, formData);
        setExecution({ status: 'success', data: demoResponse });
        toast({
          title: 'Demo executed',
          description: 'This is a demo response. No actual workflow was triggered.',
        });
      }, 2000);
      return;
    }

    try {
      const response = await fetch(app.webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const responseData = await response.json();
      setExecution({ status: 'success', data: responseData });
      
      // Update last run time
      updateAppLastRun(app.id);
      
      toast({
        title: 'Workflow executed successfully',
        description: 'Your workflow has been triggered and completed.',
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
      setExecution({ status: 'error', error: errorMessage });
      
      toast({
        title: 'Execution failed',
        description: errorMessage,
        variant: 'destructive',
      });
    }
  };

  const renderFormField = (field: InputField) => {
    const value = formData[field.name] || '';

    switch (field.type) {
      case 'textarea':
        return (
          <Textarea
            id={field.name}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            data-testid={`input-${field.name}`}
          />
        );
      
      case 'select':
        return (
          <Select 
            value={value} 
            onValueChange={(val) => handleInputChange(field.name, val)}
          >
            <SelectTrigger data-testid={`select-${field.name}`}>
              <SelectValue placeholder={field.placeholder || `Select ${field.label}`} />
            </SelectTrigger>
            <SelectContent>
              {field.options?.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );
      
      case 'checkbox':
        return (
          <div className="flex items-center space-x-2">
            <Checkbox
              id={field.name}
              checked={value}
              onCheckedChange={(checked) => handleInputChange(field.name, checked)}
              data-testid={`checkbox-${field.name}`}
            />
            <Label htmlFor={field.name} className="text-sm">
              {field.label}
            </Label>
          </div>
        );
      
      default:
        return (
          <Input
            id={field.name}
            type={field.type}
            value={value}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            placeholder={field.placeholder}
            required={field.required}
            data-testid={`input-${field.name}`}
          />
        );
    }
  };

  const renderResults = () => {
    if (!hasExecuted) {
      return (
        <div className="text-center py-12">
          <Zap className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">Ready to Execute</h4>
          <p className="text-muted-foreground">
            Fill out the form and click "Run Workflow" to see results here.
          </p>
        </div>
      );
    }

    if (execution.status === 'loading') {
      return (
        <div className="text-center py-12">
          <Loader2 className="mx-auto h-12 w-12 text-primary animate-spin mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">Executing Workflow</h4>
          <p className="text-muted-foreground">
            {app?.isDemo ? 'Generating demo response...' : 'Please wait while your workflow executes...'}
          </p>
        </div>
      );
    }

    if (execution.status === 'error') {
      return (
        <div className="text-center py-12">
          <AlertCircle className="mx-auto h-12 w-12 text-destructive mb-4" />
          <h4 className="text-lg font-medium text-foreground mb-2">Execution Failed</h4>
          <p className="text-muted-foreground mb-4">{execution.error}</p>
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              This could be due to network issues, CORS restrictions, or the webhook being unavailable.
            </AlertDescription>
          </Alert>
        </div>
      );
    }

    // Success state
    return (
      <div className="space-y-4">
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            {app?.isDemo ? 'Demo execution completed' : 'Workflow executed successfully'}
          </AlertDescription>
        </Alert>

        {/* Demo-specific formatted results */}
        {app?.id === 'demo-lead-scoring' && execution.data && (
          <div className="bg-muted rounded-lg p-4">
            <h4 className="text-sm font-medium text-foreground mb-3">Lead Scoring Results:</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Overall Lead Score:</span>
                <span className="text-lg font-semibold text-green-600">
                  {execution.data.leadScore}/100
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Company Size Score:</span>
                <span className="text-sm font-medium text-foreground">
                  {execution.data.breakdown.companySize}/25
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Industry Match:</span>
                <span className="text-sm font-medium text-foreground">
                  {execution.data.breakdown.industryMatch}/25
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Engagement Score:</span>
                <span className="text-sm font-medium text-foreground">
                  {execution.data.breakdown.engagement}/25
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Contact Quality:</span>
                <span className="text-sm font-medium text-foreground">
                  {execution.data.breakdown.contactQuality}/25
                </span>
              </div>
              
              <div className="mt-4 pt-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">Recommendation:</span>
                  <Badge variant="default">
                    {execution.data.recommendation}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  This lead shows strong potential with excellent company size match and good engagement history. 
                  Recommend immediate outreach.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Raw JSON response */}
        <div>
          <h4 className="text-sm font-medium text-foreground mb-2">Raw Response:</h4>
          <pre className="bg-muted text-muted-foreground p-4 rounded-lg text-xs overflow-x-auto">
            {JSON.stringify(execution.data, null, 2)}
          </pre>
        </div>
      </div>
    );
  };

  if (!match || !app) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>App not found or still loading...</AlertDescription>
        </Alert>
      </div>
    );
  }

  const Icon = getAppIcon(app.name);
  const gradient = getGradient(app.name);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/store" data-testid="link-breadcrumb-store">
              App Store
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{app.name}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-4">
            <div className={`h-12 w-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center`}>
              <Icon className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground" data-testid="text-app-name">
                {app.name}
              </h1>
              <p className="text-muted-foreground" data-testid="text-app-description">
                {app.description || 'No description provided'}
              </p>
              <div className="flex items-center mt-2 space-x-4">
                <Badge variant={app.isDemo ? 'secondary' : 'default'}>
                  {app.isDemo ? 'Demo App' : 'Imported App'}
                </Badge>
                {app.lastRun && (
                  <span className="text-sm text-muted-foreground flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    Last run: {formatDistanceToNow(new Date(app.lastRun), { addSuffix: true })}
                  </span>
                )}
              </div>
            </div>
          </div>
          <Button variant="ghost" size="icon">
            <Info className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Input Parameters</h2>
            
            <form onSubmit={executeWorkflow} className="space-y-6">
              {app.inputSchema.map((field) => (
                <div key={field.name}>
                  {field.type !== 'checkbox' && (
                    <Label htmlFor={field.name} className="block text-sm font-medium text-foreground mb-2">
                      {field.label}
                      {field.required && <span className="text-destructive ml-1">*</span>}
                    </Label>
                  )}
                  {renderFormField(field)}
                </div>
              ))}

              {/* Demo App Notice */}
              {app.isDemo && (
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Demo Application</strong><br />
                    This is a demo app. The form is interactive but will show simulated results instead of executing the actual workflow.
                  </AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full"
                disabled={execution.status === 'loading'}
                data-testid="button-run-workflow"
              >
                {execution.status === 'loading' ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {app.isDemo ? 'Generating Demo...' : 'Executing...'}
                  </>
                ) : (
                  <>
                    <Zap className="mr-2 h-4 w-4" />
                    {app.isDemo ? 'Run Demo' : 'Run Workflow'}
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        {/* Output/Results */}
        <Card>
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Results</h2>
            {renderResults()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
