ERROR_UNAUTHORIZED = 'unauthorized'
ERROR_INVALID_JSON = 'invalid_json'
ERROR_INVALID_TOOL = 'invalid_tool'
ERROR_PROMPT_REQUIRED = 'prompt_required'
ERROR_AI_SERVICE = 'ai_service_error'

TOOL_CATALOG = [
    {'id': 'writer', 'name': 'Writer', 'description': 'Draft and polish writing.'},
    {'id': 'image', 'name': 'Image', 'description': 'Generate image prompts and concepts.'},
    {'id': 'code', 'name': 'Code', 'description': 'Generate and improve code solutions.'},
    {'id': 'data', 'name': 'Data', 'description': 'Analyze and summarize data questions.'},
]

ALLOWED_TOOLS = {tool['id'] for tool in TOOL_CATALOG}
