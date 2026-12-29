import { type INodeProperties } from 'n8n-workflow';

const emailOperations: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['email'] } },
		options: [
			{
				name: 'Create Draft',
				value: 'createDraft',
				action: 'Create email draft',
				description:
					'Create a new email draft for a contact. It is not sent until Send Draft, unless Schedule At is set: then it sends on its own at that time. A draft needs a subject, a body or a Template ID, and both a subject and a body to be scheduled or sent.',
			},
			{
				name: 'Get Draft',
				value: 'getDraft',
				action: 'Get email draft',
				description: 'Retrieve an email draft by ID',
			},
			{
				name: 'Preview',
				value: 'preview',
				action: 'Preview email',
				description: 'Send a preview of an email to a specified address',
			},
			{
				name: 'Send',
				value: 'send',
				action: 'Send email',
				description:
					"Send an email immediately to a contact. If a send limit was reached or the provider failed temporarily, the email is queued instead: status is SCHEDULED or RETRYING and it will send on its own, so do not send it again. With a Template ID, merge tags in the subject are filled in for the contact, and so are the template body's when the template was made in the app's template editor; the send fails if the contact has no value for one.",
			},
			{
				name: 'Send Bulk',
				value: 'sendBulk',
				action: 'Send bulk emails',
				description:
					'Send an email to up to 500 saved contacts matching filters. Filters must include Lists, Contact IDs, Campaign IDs, or a text query; opted-out and unsubscribed contacts are skipped.',
			},
			{
				name: 'Send Draft',
				value: 'sendDraft',
				action: 'Send email draft',
				description:
					'Send a previously created email draft immediately. If a send limit was reached or the provider failed temporarily, the email is queued instead: status is SCHEDULED or RETRYING and it will send on its own, so do not send it again.',
			},
			{
				name: 'Update Draft',
				value: 'updateDraft',
				action: 'Update email draft',
				description:
					'Update properties of an email draft. A new body is sent as written: its merge tags are not filled in. Merge tags in the subject of a draft made from a template are filled in when it is sent or scheduled, and that fails if the contact has no value for one.',
			},
		],
		default: 'send',
	},
];

const BULK_FILTER_OPTIONS: INodeProperties[] = [
	{
		displayName: 'Contact IDs',
		name: 'contactIds',
		type: 'string',
		default: '',
		description: 'Comma-separated saved contact IDs to include',
	},
	{
		displayName: 'Lists',
		name: 'lists',
		type: 'string',
		default: '',
		description: 'Comma-separated list IDs to filter contacts by',
	},
	{
		displayName: 'Query Text',
		name: 'queryText',
		type: 'string',
		default: '',
		description: 'General text search across contact fields',
	},
	{
		displayName: 'Query Text Name',
		name: 'queryTextName',
		type: 'string',
		default: '',
		description: 'Search by contact name',
	},
	{
		displayName: 'Query Text Company',
		name: 'queryTextCompany',
		type: 'string',
		default: '',
		description: 'Search by company name',
	},
	{
		displayName: 'Query Text Domain',
		name: 'queryTextDomain',
		type: 'string',
		default: '',
		description: 'Search by company domain',
	},
	{
		displayName: 'Query Text Title',
		name: 'queryTextTitle',
		type: 'string',
		default: '',
		description: 'Search by job title',
	},
	{
		displayName: 'Query Text Location',
		name: 'queryTextLocation',
		type: 'string',
		default: '',
		description: 'Search by contact location',
	},
	{
		displayName: 'Industry Filters',
		name: 'industryFilters',
		type: 'string',
		default: '',
		description: 'Comma-separated industries',
	},
	{
		displayName: 'Company Filters',
		name: 'companyFilters',
		type: 'string',
		default: '',
		description: 'Comma-separated companies',
	},
	{
		displayName: 'Seniorities',
		name: 'seniorities',
		type: 'string',
		default: '',
		description: 'Comma-separated seniority levels',
	},
	{
		displayName: 'Departments',
		name: 'departments',
		type: 'string',
		default: '',
		description: 'Comma-separated departments',
	},
	{
		displayName: 'Prospect Statuses',
		name: 'prospectStatuses',
		type: 'string',
		default: '',
		description: 'Comma-separated prospect statuses',
	},
	{
		displayName: 'Engagement Statuses',
		name: 'engagementStatuses',
		type: 'string',
		default: '',
		description: 'Comma-separated engagement statuses',
	},
	{
		displayName: 'Employee Size Filters',
		name: 'employeeSizeFilters',
		type: 'string',
		default: '',
		description: 'Comma-separated employee size ranges',
	},
	{
		displayName: 'Revenue Filters',
		name: 'revenueFilters',
		type: 'string',
		default: '',
		description: 'Comma-separated revenue ranges',
	},
	{
		displayName: 'Campaign IDs',
		name: 'campaignIds',
		type: 'string',
		default: '',
		description: 'Comma-separated campaign IDs',
	},
	{
		displayName: 'Technologies',
		name: 'technologies',
		type: 'string',
		default: '',
		description: 'Comma-separated technologies used',
	},
];

const emailFields: INodeProperties[] = [
	// ------ Shared: Email ID ------
	{
		displayName: 'Email ID',
		name: 'emailId',
		type: 'number',
		default: 0,
		required: true,
		description: 'The ID of the email',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['getDraft', 'updateDraft', 'sendDraft'],
			},
		},
	},
	{
		displayName: 'Simplify',
		name: 'simplify',
		type: 'boolean',
		default: true,
		description: 'Whether to return a simplified version of the response instead of the raw data',
		displayOptions: {
			show: { resource: ['email'], operation: ['getDraft'] },
		},
	},
	// ------ Create Draft / Send ------
	{
		displayName: 'Contact ID',
		name: 'contactId',
		type: 'number',
		default: 0,
		required: true,
		description: 'The contact to send the email to',
		displayOptions: {
			show: { resource: ['email'], operation: ['createDraft', 'send'] },
		},
	},
	{
		displayName: 'From',
		name: 'from',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'e.g. sender@example.com',
		description: 'The sender email address',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['createDraft', 'send', 'sendBulk'],
			},
		},
	},
	{
		displayName: 'To',
		name: 'to',
		type: 'string',
		default: '',
		required: true,
		placeholder: 'e.g. recipient@example.com',
		description: 'The recipient email address',
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['createDraft', 'send', 'preview'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['email'],
				operation: ['createDraft', 'send'],
			},
		},
		options: [
			{
				displayName: 'BCC',
				name: 'bcc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Body',
				name: 'body',
				type: 'string',
				default: '',
				typeOptions: { rows: 5 },
				description: "Email body. Defaults to the template's body when a Template ID is set.",
			},
			{
				displayName: 'CC',
				name: 'cc',
				type: 'string',
				default: '',
			},
			{
				// The send_email MCP schema has no scheduleAt; only drafts
				// can be scheduled, so hide it on the Send operation.
				displayName: 'Schedule At',
				name: 'scheduleAt',
				type: 'dateTime',
				default: '',
				description:
					'When to send the email (ISO 8601). The draft then sends on its own and needs both a subject and a body.',
				displayOptions: {
					show: { '/operation': ['createDraft'] },
				},
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
				description: "Email subject. Defaults to the template's subject when a Template ID is set.",
			},
			{
				displayName: 'Template ID',
				name: 'templateId',
				type: 'number',
				default: 0,
				description:
					'Template that provides the subject and body when they are not set. An AI prompt template provides neither.',
			},
		],
	},
	// ------ Update Draft ------
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['email'], operation: ['updateDraft'] },
		},
		options: [
			{
				displayName: 'BCC',
				name: 'bcc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Body',
				name: 'body',
				type: 'string',
				default: '',
				typeOptions: { rows: 5 },
				description: 'New email body. It is sent as written: its merge tags are not filled in.',
			},
			{
				displayName: 'CC',
				name: 'cc',
				type: 'string',
				default: '',
			},
			{
				displayName: 'Schedule At',
				name: 'scheduleAt',
				type: 'dateTime',
				default: '',
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
			},
			{
				displayName: 'To',
				name: 'to',
				type: 'string',
				default: '',
			},
		],
	},
	// ------ Send Draft ------
	{
		displayName: 'From',
		name: 'from',
		type: 'string',
		default: '',
		description: 'Sender email address (overrides draft default)',
		displayOptions: {
			show: { resource: ['email'], operation: ['sendDraft'] },
		},
	},
	// ------ Send Bulk ------
	{
		displayName: 'Bulk Fields',
		name: 'bulkFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['email'], operation: ['sendBulk'] },
		},
		options: [
			{
				displayName: 'Body',
				name: 'body',
				type: 'string',
				default: '',
				typeOptions: { rows: 5 },
				description:
					'Email body HTML (required if no Template ID). Supports square-bracket merge tags such as [first_name], [company]; unknown tags are not checked and reach the recipient as literal text.',
			},
			{
				displayName: 'Idempotency Key',
				name: 'idempotencyKey',
				type: 'string',
				default: '',
				description:
					'Retry token (max 255 characters). Re-sending the same request with the same key returns the original job instead of mailing again; the same key with a different audience or message is rejected.',
			},
			{
				displayName: 'Schedule At',
				name: 'scheduleAt',
				type: 'dateTime',
				default: '',
				description: 'When to send the email (ISO 8601)',
			},
			{
				displayName: 'Subject',
				name: 'subject',
				type: 'string',
				default: '',
				description:
					'Email subject (required if no Template ID). Supports square-bracket merge tags such as [first_name], [company]; unknown tags are not checked and reach the recipient as literal text.',
			},
			{
				displayName: 'Template ID',
				name: 'templateId',
				type: 'number',
				default: 0,
			},
		],
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		description:
			'Filter criteria to select saved contacts for bulk email. Must include at least one of Lists, Contact IDs, Campaign IDs, or a text query. The send is rejected (not truncated) if more than 500 contacts match.',
		displayOptions: {
			show: { resource: ['email'], operation: ['sendBulk'] },
		},
		options: BULK_FILTER_OPTIONS,
	},
	// ------ Preview ------
	{
		displayName: 'Subject',
		name: 'subject',
		type: 'string',
		default: '',
		required: true,
		description: 'Email subject line to preview',
		displayOptions: {
			show: { resource: ['email'], operation: ['preview'] },
		},
	},
	{
		displayName: 'Body',
		name: 'body',
		type: 'string',
		default: '',
		required: true,
		typeOptions: { rows: 5 },
		description: 'Email body HTML content to preview',
		displayOptions: {
			show: { resource: ['email'], operation: ['preview'] },
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: { resource: ['email'], operation: ['preview'] },
		},
		options: [
			{
				displayName: 'From',
				name: 'from',
				type: 'string',
				default: '',
				description: 'Sender email address',
			},
			{
				displayName: 'Template ID',
				name: 'templateId',
				type: 'number',
				default: 0,
				description: 'Template ID to use for preview',
			},
		],
	},
];

export { emailOperations, emailFields };
