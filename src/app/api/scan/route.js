export async function POST(request) {
  try {
    const { url } = await request.json();
    
    // Try multiple strategies to bypass bot detection
    const strategies = [
      // Strategy 1: Mobile browser simulation
      {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none',
        'Cache-Control': 'max-age=0'
      },
      // Strategy 2: Firefox simulation
      {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1',
        'Sec-Fetch-Dest': 'document',
        'Sec-Fetch-Mode': 'navigate',
        'Sec-Fetch-Site': 'none'
      },
      // Strategy 3: Safari simulation
      {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.1 Safari/605.1.15',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
        'Accept-Encoding': 'gzip, deflate, br',
        'Connection': 'keep-alive',
        'Upgrade-Insecure-Requests': '1'
      }
    ];
    
    let lastError = null;
    
    for (let i = 0; i < strategies.length; i++) {
      try {
        // Add random delay to simulate human behavior
        if (i > 0) {
          await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
        }
        
        const response = await fetch(url, {
          headers: strategies[i],
          method: 'GET',
          redirect: 'follow'
        });
        
        const html = await response.text();
        
        if (response.ok || !html.includes('Sorry, something went wrong')) {
          return Response.json({ 
            content: html,
            status: response.status,
            url: response.url,
            statusText: response.statusText,
            success: response.ok,
            strategy: `Strategy ${i + 1}: ${strategies[i]['User-Agent'].includes('iPhone') ? 'Mobile Safari' : strategies[i]['User-Agent'].includes('Firefox') ? 'Firefox' : 'Safari'}`
          });
        }
        
        lastError = { response, html };
        
      } catch (error) {
        lastError = error;
        continue;
      }
    }
    
    // If all strategies failed, return the last attempt
    if (lastError && lastError.response) {
      return Response.json({ 
        content: lastError.html,
        status: lastError.response.status,
        url: lastError.response.url,
        statusText: lastError.response.statusText,
        success: false,
        strategy: 'All strategies attempted'
      });
    }

  } catch (error) {
    console.error('Scan error:', error);
    return Response.json(
      { error: `Failed to fetch website: ${error.message}` },
      { status: 500 }
    );
  }
}