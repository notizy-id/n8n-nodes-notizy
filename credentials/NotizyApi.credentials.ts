import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	Icon,
	INodeProperties,
} from 'n8n-workflow';

export class NotizyApi implements ICredentialType {
	name = 'notizyApi';

	displayName = 'Notizy API';

	icon: Icon = { light: 'file:../icons/notizy.svg', dark: 'file:../icons/notizy.dark.svg' };

	documentationUrl = 'https://github.com/notizy-id/n8n-nodes-notizy#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'Create one in the Notizy dashboard under Settings > API',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-api-key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.notizy.id',
			url: '/v1/accounts',
		},
	};
}
