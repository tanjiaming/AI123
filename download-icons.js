const https = require('https');
const fs = require('fs');
const path = require('path');

const icons = [
  { domain: 'doubao.com', name: 'doubao.png' },
  { domain: 'xinghuo.xfyun.cn', name: 'xinghuo.png' },
  { domain: 'yuanbao.tencent.com', name: 'yuanbao.png' },
  { domain: 'kimi.moonshot.cn', name: 'kimi.png' },
  { domain: 'deepseek.com', name: 'deepseek.png' },
  { domain: 'tongyi.aliyun.com', name: 'tongyi.png' },
  { domain: 'yiyan.baidu.com', name: 'yiyan.png' },
  { domain: 'chatglm.cn', name: 'chatglm.png' },
  { domain: 'openai.com', name: 'openai.png' },
  { domain: 'claude.ai', name: 'claude.png' },
  { domain: 'gemini.google.com', name: 'gemini.png' },
  { domain: 'x.ai', name: 'grok.png' },
  { domain: 'liblib.art', name: 'liblib.png' },
  { domain: 'klingai.com', name: 'klingai.png' },
  { domain: 'jianying.com', name: 'jianying.png' },
  { domain: 'gaoding.com', name: 'gaoding.png' },
  { domain: 'designkit.cn', name: 'designkit.png' },
  { domain: 'midjourney.com', name: 'midjourney.png' },
  { domain: 'stability.ai', name: 'stability.png' },
  { domain: 'remove.bg', name: 'removebg.png' },
  { domain: 'canva.com', name: 'canva.png' },
  { domain: 'civitai.com', name: 'civitai.png' },
  { domain: 'hailuoai.video', name: 'hailuoai.png' },
  { domain: 'virbo.com', name: 'virbo.png' },
  { domain: 'vidu.com', name: 'vidu.png' },
  { domain: 'youyan.com', name: 'youyan.png' },
  { domain: 'runwayml.com', name: 'runway.png' },
  { domain: 'pika.art', name: 'pika.png' },
  { domain: 'heygen.com', name: 'heygen.png' },
  { domain: 'synthesia.io', name: 'synthesia.png' },
  { domain: 'ibiling.cn', name: 'ibiling.png' },
  { domain: 'xinhuaskl.com', name: 'xinhuaskl.png' },
  { domain: 'xfyun.cn', name: 'xfyun.png' },
  { domain: 'notion.so', name: 'notion.png' },
  { domain: 'grammarly.com', name: 'grammarly.png' },
  { domain: 'jasper.ai', name: 'jasper.png' },
  { domain: 'writesonic.com', name: 'writesonic.png' },
  { domain: 'copy.ai', name: 'copyai.png' },
  { domain: 'aippt.cn', name: 'aippt.png' },
  { domain: 'coze.cn', name: 'coze.png' },
  { domain: 'metaso.cn', name: 'metaso.png' },
  { domain: 'islide.cc', name: 'islide.png' },
  { domain: 'gamma.app', name: 'gamma.png' },
  { domain: 'perplexity.ai', name: 'perplexity.png' },
  { domain: 'trae.ai', name: 'trae.png' },
  { domain: 'github.com', name: 'github.png' },
  { domain: 'cursor.sh', name: 'cursor.png' },
  { domain: 'codeium.com', name: 'codeium.png' },
  { domain: 'tabnine.com', name: 'tabnine.png' },
  { domain: 'sourcegraph.com', name: 'sourcegraph.png' },
  { domain: 'manus.im', name: 'manus.png' },
  { domain: 'genspark.ai', name: 'genspark.png' },
  { domain: 'atoms.com', name: 'atoms.png' },
  { domain: 'flowith.io', name: 'flowith.png' },
];

const outputDir = path.join(__dirname, 'icons');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function downloadIcon(domain, filename) {
  return new Promise((resolve, reject) => {
    const url = `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
    const filePath = path.join(outputDir, filename);
    const file = fs.createWriteStream(filePath);
    
    const request = https.get(url, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        https.get(redirectUrl, (redirectResponse) => {
          redirectResponse.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log(`✓ Downloaded: ${filename}`);
            resolve();
          });
        }).on('error', reject);
      } else {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✓ Downloaded: ${filename}`);
          resolve();
        });
      }
    });
    
    request.on('error', (err) => {
      fs.unlink(filePath, () => {});
      console.log(`✗ Failed: ${filename} - ${err.message}`);
      resolve();
    });
    
    request.on('timeout', () => {
      request.destroy();
      fs.unlink(filePath, () => {});
      console.log(`✗ Timeout: ${filename}`);
      resolve();
    });
  });
}

async function downloadAll() {
  console.log('Starting icon download...\n');
  
  for (const icon of icons) {
    await downloadIcon(icon.domain, icon.name);
  }
  
  console.log('\nDownload complete!');
}

downloadAll().catch(console.error);
