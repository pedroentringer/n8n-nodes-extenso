"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Extenso = void 0;
const extenso_1 = __importDefault(require("extenso"));
const n8n_workflow_1 = require("n8n-workflow");
function parseOptions(options) {
    if (typeof options !== 'string')
        return options;
    const trimmed = options.trim();
    return trimmed ? JSON.parse(trimmed) : undefined;
}
class Extenso {
    constructor() {
        this.description = {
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
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        for (let i = 0; i < items.length; i++) {
            try {
                const number = this.getNodeParameter('number', i);
                const options = parseOptions(this.getNodeParameter('options', i, {}));
                returnData.push({
                    json: {
                        text: (0, extenso_1.default)(number, options),
                    },
                    pairedItem: { item: i },
                });
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: { ...items[i].json, error: error.message },
                        pairedItem: { item: i },
                    });
                    continue;
                }
                throw new n8n_workflow_1.NodeOperationError(this.getNode(), error, { itemIndex: i });
            }
        }
        return [returnData];
    }
}
exports.Extenso = Extenso;
//# sourceMappingURL=Extenso.node.js.map