# Image Search MCP Server

A Model Context Protocol (MCP) server that provides image search capabilities using DuckDuckGo.

## Features

- Search for images using DuckDuckGo's image search
- Returns image URLs, thumbnails, titles, dimensions, and source information
- Easy integration with Claude Desktop and other MCP clients

## Installation

```bash
npm install
npm run build
```

## Usage with Claude Desktop

Add this to your Claude Desktop configuration file:

**macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "image-search": {
      "command": "node",
      "args": ["/absolute/path/to/image-search-mcp/dist/index.js"]
    }
  }
}
```

## Available Tools

### search_images

Search for images using DuckDuckGo.

**Parameters:**
- `query` (string, required): The search query for finding images
- `max_results` (number, optional): Maximum number of results to return (default: 10, max: 50)

**Example:**
```json
{
  "query": "sunset landscape",
  "max_results": 5
}
```

**Returns:**
```json
[
  {
    "title": "Beautiful Sunset",
    "url": "https://example.com/image.jpg",
    "thumbnail": "https://example.com/thumb.jpg",
    "width": 1920,
    "height": 1080,
    "source": "https://example.com"
  }
]
```

## Development

```bash
# Watch mode for development
npm run watch

# Build
npm run build

# Run directly
npm run dev
```

## License

MIT