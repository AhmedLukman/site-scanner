export async function POST(request) {
  try {
    const { url } = await request.json();
    
    const response = await fetch(url);
    const html = await response.text();
    
    return Response.json({
      content: html
    });

  } catch (error) {
    return Response.json(
      { error: 'Failed to fetch website' },
      { status: 500 }
    );
  }
}