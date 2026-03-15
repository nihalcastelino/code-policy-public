/**
 * Data processing handler — demo file with intentional issues
 */
import fs from 'fs';
import path from 'path';

// SECURITY ISSUE: Path traversal vulnerability
export function readFile(filePath: string): string {
  // No validation — attacker can use ../../etc/passwd
  return fs.readFileSync(filePath, 'utf-8');
}

// SECURITY ISSUE: Command injection
import { exec } from 'child_process';

export function runDiagnostic(hostname: string): Promise<string> {
  return new Promise((resolve, reject) => {
    // User-controlled input directly in shell command
    exec(`ping -c 4 ${hostname}`, (error, stdout) => {
      if (error) reject(error);
      resolve(stdout);
    });
  });
}

// CODE QUALITY: Deeply nested callback hell
export function processData(inputPath: string, outputPath: string) {
  fs.readFile(inputPath, 'utf-8', (err, data) => {
    if (err) {
      console.log('Error reading file');
    } else {
      const parsed = JSON.parse(data);
      if (parsed.items) {
        parsed.items.forEach((item: any) => {
          if (item.type === 'important') {
            fs.writeFile(outputPath, JSON.stringify(item), (err) => {
              if (err) {
                console.log('Error writing file');
              } else {
                console.log('Done');
              }
            });
          }
        });
      }
    }
  });
}

// CODE QUALITY: Function too long, multiple responsibilities
export async function importData(source: string, format: string, target: string) {
  let rawData: string;

  if (source.startsWith('http')) {
    const response = await fetch(source);
    rawData = await response.text();
  } else {
    rawData = fs.readFileSync(source, 'utf-8');
  }

  let parsed: any;
  if (format === 'json') {
    parsed = JSON.parse(rawData);
  } else if (format === 'csv') {
    parsed = rawData.split('\n').map(line => line.split(','));
  } else {
    throw new Error('Unsupported format');
  }

  // No validation of parsed data
  const transformed = parsed.map((item: any) => ({
    id: item.id || Math.random().toString(36),
    name: item.name || 'Unknown',
    value: item.value,
    timestamp: new Date().toISOString(),
  }));

  fs.writeFileSync(target, JSON.stringify(transformed, null, 2));

  // TODO: Add proper error handling here
  // TODO: Validate input data
  // TODO: Add logging

  return { count: transformed.length, target };
}
