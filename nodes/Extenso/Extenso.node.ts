import extenso from 'extenso';
import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

type ExtensoNumber = Parameters<typeof extenso>[0];
type ExtensoOptions = Parameters<typeof extenso>[1];

function parseOptions(options: unknown): ExtensoOptions {
	if (typeof options !== 'string') return options as ExtensoOptions;

	const trimmed = options.trim();
	return trimmed ? JSON.parse(trimmed) as ExtensoOptions : undefined;
}

export class Extenso implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Extenso',
		name: 'extenso',
		group: ['transform'],
		version: 1,
		description: 'Write numbers in Portuguese using extenso',
		defaults: {
			name: 'Extenso',
		},
		inputs: ['main'],
		outputs: ['main'],
		properties: [
			{
				displayName: 'Number',
				name: 'number',
				type: 'string',
				default: '={{$json.number ?? $json.value}}',
				required: true,
			},
			{
				displayName: 'Options',
				name: 'options',
				type: 'json',
				default: '{}',
			}
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const number = this.getNodeParameter('number', i) as ExtensoNumber;
				const options = parseOptions(this.getNodeParameter('options', i, {}));

				returnData.push({
					json: {
						text: extenso(number, options),
					},
					pairedItem: { item: i },
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { ...items[i].json, error: (error as Error).message },
						pairedItem: { item: i },
					});
					continue;
				}

				throw new NodeOperationError(this.getNode(), error as Error, { itemIndex: i });
			}
		}

		return [returnData];
	}
}
