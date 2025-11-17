import axios from 'axios';
import * as cheerio from 'cheerio';

export interface ImageResult {
  title: string;
  url: string;
  thumbnail: string;
  width?: number;
  height?: number;
  source: string;
}

export async function searchImages(query: string, maxResults: number = 10): Promise<ImageResult[]> {
  try {
    // DuckDuckGo image search endpoint
    const searchUrl = 'https://duckduckgo.com/';

    // First, get the vqd token which is required for the API
    const response = await axios.get(searchUrl, {
      params: { q: query },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    // Extract vqd token from the response
    const $ = cheerio.load(response.data);
    const vqdMatch = response.data.match(/vqd=['"]([^'"]+)['"]/);

    if (!vqdMatch) {
      throw new Error('Could not extract vqd token');
    }

    const vqd = vqdMatch[1];

    // Now make the actual image search request
    const imageSearchUrl = 'https://duckduckgo.com/i.js';
    const imageResponse = await axios.get(imageSearchUrl, {
      params: {
        l: 'us-en',
        o: 'json',
        q: query,
        vqd: vqd,
        f: ',,,',
        p: '1',
        v7exp: 'a'
      },
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Referer': 'https://duckduckgo.com/'
      }
    });

    const results: ImageResult[] = [];
    const data = imageResponse.data;

    if (data.results && Array.isArray(data.results)) {
      for (const item of data.results.slice(0, maxResults)) {
        results.push({
          title: item.title || '',
          url: item.image || '',
          thumbnail: item.thumbnail || item.image || '',
          width: item.width,
          height: item.height,
          source: item.source || item.url || ''
        });
      }
    }

    return results;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`DuckDuckGo image search failed: ${error.message}`);
    }
    throw error;
  }
}
