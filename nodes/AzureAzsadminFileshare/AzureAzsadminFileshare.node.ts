import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminFileshare implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Fileshare',
                name: 'N8nDevAzureAzsadminFileshare',
                icon: { light: 'file:./azure-azsadmin-fileshare.png', dark: 'file:./azure-azsadmin-fileshare.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'File share API endpoints and objects.',
                defaults: { name: 'Azure Azsadmin Fileshare' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminFileshareApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
