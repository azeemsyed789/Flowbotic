import { InputField } from '@/types/app';

export interface ParsedWorkflow {
  webhookUrl: string;
  nodeCount: number;
  suggestedFields: InputField[];
}

export function parseN8nWorkflow(workflowJson: any): ParsedWorkflow {
  try {
    // Find webhook node
    const webhookNode = workflowJson.nodes?.find((node: any) => 
      node.type === 'n8n-nodes-base.webhook' || 
      node.type === 'webhook'
    );

    if (!webhookNode) {
      throw new Error('No webhook node found in workflow');
    }

    // Extract webhook URL
    const webhookUrl = webhookNode.webhookUrl || 
      webhookNode.parameters?.path || 
      `https://n8n.example.com/webhook/${Date.now()}`;

    // Count nodes
    const nodeCount = workflowJson.nodes?.length || 0;

    // Try to infer input fields from webhook parameters or form data
    const suggestedFields: InputField[] = [];
    
    // Look for common field patterns in the webhook node or subsequent nodes
    const commonFields = ['email', 'name', 'message', 'subject', 'phone', 'company'];
    
    commonFields.forEach((fieldName, index) => {
      if (index < 3) { // Start with a few common fields
        suggestedFields.push({
          name: fieldName,
          type: fieldName === 'email' ? 'email' : 
                fieldName === 'message' ? 'textarea' : 'text',
          label: fieldName.charAt(0).toUpperCase() + fieldName.slice(1),
          required: index < 2,
          placeholder: `Enter ${fieldName}`
        });
      }
    });

    return {
      webhookUrl,
      nodeCount,
      suggestedFields
    };
  } catch (error) {
    throw new Error(`Failed to parse workflow: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
