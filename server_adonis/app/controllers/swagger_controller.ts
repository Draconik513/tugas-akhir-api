import type { HttpContext } from '@adonisjs/core/http'
import { readFileSync } from 'fs'
import { join } from 'path'
import yaml from 'yamljs'

export default class SwaggerController {
  async docs({ response }: HttpContext) {
    try {
      const swaggerPath = join(process.cwd(), 'swagger.yaml')
      const swaggerDoc = yaml.load(swaggerPath)
      
      const html = `
<!DOCTYPE html>
<html>
<head>
  <title>API Documentation</title>
  <link rel="stylesheet" type="text/css" href="https://unpkg.com/swagger-ui-dist@3.25.0/swagger-ui.css" />
  <style>
    html { box-sizing: border-box; overflow: -moz-scrollbars-vertical; overflow-y: scroll; }
    *, *:before, *:after { box-sizing: inherit; }
    body { margin:0; background: #fafafa; }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@3.25.0/swagger-ui-bundle.js"></script>
  <script src="https://unpkg.com/swagger-ui-dist@3.25.0/swagger-ui-standalone-preset.js"></script>
  <script>
    window.onload = function() {
      const ui = SwaggerUIBundle({
        spec: ${JSON.stringify(swaggerDoc)},
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [
          SwaggerUIBundle.presets.apis,
          SwaggerUIStandalonePreset
        ],
        plugins: [
          SwaggerUIBundle.plugins.DownloadUrl
        ],
        layout: "StandaloneLayout"
      });
    };
  </script>
</body>
</html>`
      
      response.header('Content-Type', 'text/html')
      return html
    } catch (error) {
      return response.status(500).json({
        success: false,
        message: 'Failed to load API documentation',
        error: error.message
      })
    }
  }

  async json({ response }: HttpContext) {
    try {
      const swaggerPath = join(process.cwd(), 'swagger.yaml')
      const swaggerDoc = yaml.load(swaggerPath)
      return response.json(swaggerDoc)
    } catch (error) {
      return response.status(500).json({
        success: false,
        message: 'Failed to load swagger.yaml',
        error: error.message
      })
    }
  }
}