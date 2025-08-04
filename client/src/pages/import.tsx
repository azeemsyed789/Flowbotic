import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Upload, FileJson, Plus, X, ChevronLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { parseN8nWorkflow, ParsedWorkflow } from '@/utils/workflow-parser';
import { addApp } from '@/utils/app-storage';
import { InputField, App } from '@/types/app';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export default function Import() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [file, setFile] = useState<File | null>(null);
  const [appName, setAppName] = useState('');
  const [appDescription, setAppDescription] = useState('');
  const [parsedWorkflow, setParsedWorkflow] = useState<ParsedWorkflow | null>(null);
  const [inputFields, setInputFields] = useState<InputField[]>([]);
  const [originalWorkflow, setOriginalWorkflow] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (!selectedFile) return;

    if (!selectedFile.name.endsWith('.json')) {
      toast({
        title: 'Invalid file type',
        description: 'Please select a JSON file.',
        variant: 'destructive',
      });
      return;
    }

    setFile(selectedFile);
    setIsLoading(true);

    try {
      const fileContent = await selectedFile.text();
      const workflowJson = JSON.parse(fileContent);
      const parsed = parseN8nWorkflow(workflowJson);
      
      setParsedWorkflow(parsed);
      setInputFields(parsed.suggestedFields);
      setOriginalWorkflow(workflowJson);
      
      // Set default app name if not provided
      if (!appName) {
        setAppName(workflowJson.name || 'Imported Workflow');
      }

      toast({
        title: 'Workflow parsed successfully',
        description: `Found ${parsed.nodeCount} nodes and extracted webhook URL.`,
      });
    } catch (error) {
      toast({
        title: 'Parse error',
        description: error instanceof Error ? error.message : 'Failed to parse workflow file',
        variant: 'destructive',
      });
      setFile(null);
      setParsedWorkflow(null);
      setInputFields([]);
      setOriginalWorkflow(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddField = () => {
    setInputFields([
      ...inputFields,
      {
        name: '',
        type: 'text',
        label: '',
        required: false,
      },
    ]);
  };

  const handleRemoveField = (index: number) => {
    setInputFields(inputFields.filter((_, i) => i !== index));
  };

  const handleFieldChange = (index: number, field: Partial<InputField>) => {
    setInputFields(
      inputFields.map((f, i) => (i === index ? { ...f, ...field } : f))
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    
    if (!parsedWorkflow || !appName.trim()) {
      toast({
        title: 'Missing information',
        description: 'Please provide an app name and upload a workflow file.',
        variant: 'destructive',
      });
      return;
    }

    const validFields = inputFields.filter(field => field.name.trim() && field.label.trim());
    
    const newApp: App = {
      id: `app-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: appName.trim(),
      description: appDescription.trim() || undefined,
      webhookUrl: parsedWorkflow.webhookUrl,
      inputSchema: validFields,
      isDemo: false,
      createdAt: new Date().toISOString(),
      originalWorkflow,
    };

    addApp(newApp);
    
    toast({
      title: 'App created successfully',
      description: `${newApp.name} has been added to your app store.`,
    });

    setLocation('/');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/" data-testid="link-breadcrumb-dashboard">
              Dashboard
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Import Workflow</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground" data-testid="text-page-title">
          Import n8n Workflow
        </h1>
        <p className="mt-2 text-muted-foreground">
          Upload your n8n JSON workflow file to create an interactive web application
        </p>
      </div>

      {/* Import Form */}
      <Card>
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload */}
            <div>
              <Label className="text-sm font-medium text-foreground mb-2 block">
                Workflow File
              </Label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-dashed border-border rounded-xl hover:border-muted-foreground transition-colors duration-200">
                <div className="space-y-1 text-center">
                  <FileJson className="mx-auto h-12 w-12 text-muted-foreground" />
                  <div className="flex text-sm text-muted-foreground">
                    <label 
                      htmlFor="file-upload" 
                      className="relative cursor-pointer bg-background rounded-md font-medium text-primary hover:text-primary/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-primary"
                    >
                      <span>Upload a file</span>
                      <input 
                        id="file-upload" 
                        name="file-upload" 
                        type="file" 
                        accept=".json" 
                        className="sr-only"
                        onChange={handleFileChange}
                        data-testid="input-file-upload"
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-muted-foreground">JSON files up to 10MB</p>
                  {file && (
                    <p className="text-sm text-primary font-medium">
                      Selected: {file.name}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* App Configuration */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="app-name" className="text-sm font-medium text-foreground mb-2 block">
                  App Name
                </Label>
                <Input
                  id="app-name"
                  value={appName}
                  onChange={(e) => setAppName(e.target.value)}
                  placeholder="My Awesome Workflow App"
                  required
                  data-testid="input-app-name"
                />
              </div>
              <div>
                <Label htmlFor="app-description" className="text-sm font-medium text-foreground mb-2 block">
                  Description (Optional)
                </Label>
                <Input
                  id="app-description"
                  value={appDescription}
                  onChange={(e) => setAppDescription(e.target.value)}
                  placeholder="Brief description of what this app does"
                  data-testid="input-app-description"
                />
              </div>
            </div>

            {/* Workflow Analysis Results */}
            {parsedWorkflow && (
              <div data-testid="section-workflow-analysis">
                <h3 className="text-lg font-medium text-foreground mb-4">Workflow Analysis</h3>
                <div className="bg-muted rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Webhook URL:</span>
                    <code className="text-sm bg-background px-2 py-1 rounded border text-foreground">
                      {parsedWorkflow.webhookUrl}
                    </code>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Nodes Found:</span>
                    <span className="text-sm text-muted-foreground">
                      {parsedWorkflow.nodeCount} nodes
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Input Schema Configuration */}
            {inputFields.length > 0 && (
              <div data-testid="section-input-schema">
                <h3 className="text-lg font-medium text-foreground mb-4">Input Schema</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Configure the input fields that will be displayed in your app's form:
                </p>
                
                <div className="space-y-4">
                  {inputFields.map((field, index) => (
                    <div key={index} className="bg-muted rounded-lg p-4" data-testid={`field-config-${index}`}>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label className="block text-xs font-medium text-foreground mb-1">
                            Field Name
                          </Label>
                          <Input
                            value={field.name}
                            onChange={(e) => handleFieldChange(index, { name: e.target.value })}
                            placeholder="fieldName"
                            className="text-sm"
                            data-testid={`input-field-name-${index}`}
                          />
                        </div>
                        <div>
                          <Label className="block text-xs font-medium text-foreground mb-1">
                            Type
                          </Label>
                          <Select 
                            value={field.type} 
                            onValueChange={(value: InputField['type']) => 
                              handleFieldChange(index, { type: value })
                            }
                          >
                            <SelectTrigger className="text-sm" data-testid={`select-field-type-${index}`}>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="text">Text</SelectItem>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="number">Number</SelectItem>
                              <SelectItem value="textarea">Textarea</SelectItem>
                              <SelectItem value="select">Select</SelectItem>
                              <SelectItem value="checkbox">Checkbox</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label className="block text-xs font-medium text-foreground mb-1">
                            Label
                          </Label>
                          <Input
                            value={field.label}
                            onChange={(e) => handleFieldChange(index, { label: e.target.value })}
                            placeholder="Field Label"
                            className="text-sm"
                            data-testid={`input-field-label-${index}`}
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Checkbox
                            id={`required-${index}`}
                            checked={field.required}
                            onCheckedChange={(checked) => 
                              handleFieldChange(index, { required: checked as boolean })
                            }
                            data-testid={`checkbox-field-required-${index}`}
                          />
                          <Label htmlFor={`required-${index}`} className="text-sm text-foreground">
                            Required field
                          </Label>
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => handleRemoveField(index)}
                          className="text-destructive hover:text-destructive"
                          data-testid={`button-remove-field-${index}`}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  ))}

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleAddField}
                    data-testid="button-add-field"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Input Field
                  </Button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 pt-6 border-t border-border">
              <Button 
                type="button" 
                variant="outline"
                onClick={() => setLocation('/')}
                data-testid="button-cancel"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={!parsedWorkflow || !appName.trim() || isLoading}
                data-testid="button-create-app"
              >
                {isLoading ? 'Processing...' : 'Create App'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
