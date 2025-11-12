import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface DealerApplication {
  id: string;
  created_at: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  business_type: string;
  years_in_business: string;
  message: string | null;
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Starting sync to Google Sheets...');

    // Initialize Supabase client
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get Google Sheets credentials
    const serviceAccountJson = Deno.env.get('GOOGLE_SERVICE_ACCOUNT_JSON');
    const sheetId = Deno.env.get('GOOGLE_SHEET_ID');

    if (!serviceAccountJson || !sheetId) {
      throw new Error('Missing Google Sheets credentials');
    }

    const serviceAccount = JSON.parse(serviceAccountJson);

    // Fetch all dealer applications from Supabase
    const { data: applications, error: fetchError } = await supabase
      .from('distributor_applications')
      .select('*')
      .order('created_at', { ascending: false });

    if (fetchError) {
      console.error('Error fetching applications:', fetchError);
      throw fetchError;
    }

    console.log(`Found ${applications?.length || 0} applications to sync`);

    // Get Google Sheets access token
    const accessToken = await getAccessToken(serviceAccount);

    // Prepare data for Google Sheets
    const headers = [
      'ID',
      'Date',
      'Name',
      'Company',
      'Email',
      'Phone',
      'City',
      'State',
      'Business Type',
      'Years in Business',
      'Message'
    ];

    const rows = applications?.map((app: DealerApplication) => [
      app.id,
      new Date(app.created_at).toLocaleString(),
      app.name,
      app.company,
      app.email,
      app.phone,
      app.city,
      app.state,
      app.business_type,
      app.years_in_business,
      app.message || ''
    ]) || [];

    // Clear existing data and write new data
    await clearAndWriteSheet(sheetId, accessToken, headers, rows);

    console.log('Successfully synced to Google Sheets');

    return new Response(
      JSON.stringify({
        success: true,
        message: `Synced ${applications?.length || 0} applications to Google Sheets`,
        count: applications?.length || 0
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error in sync-to-sheets function:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return new Response(
      JSON.stringify({
        success: false,
        error: errorMessage
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});

async function getAccessToken(serviceAccount: any): Promise<string> {
  const jwtHeader = btoa(JSON.stringify({
    alg: 'RS256',
    typ: 'JWT'
  }));

  const now = Math.floor(Date.now() / 1000);
  const jwtClaimSet = btoa(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    exp: now + 3600,
    iat: now
  }));

  const signatureInput = `${jwtHeader}.${jwtClaimSet}`;
  
  // Import the private key
  const privateKey = await crypto.subtle.importKey(
    'pkcs8',
    pemToBinary(serviceAccount.private_key),
    {
      name: 'RSASSA-PKCS1-v1_5',
      hash: 'SHA-256',
    },
    false,
    ['sign']
  );

  // Sign the JWT
  const signature = await crypto.subtle.sign(
    'RSASSA-PKCS1-v1_5',
    privateKey,
    new TextEncoder().encode(signatureInput)
  );

  const jwt = `${signatureInput}.${btoa(String.fromCharCode(...new Uint8Array(signature)))}`;

  // Exchange JWT for access token
  const tokenResponse = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!tokenResponse.ok) {
    const error = await tokenResponse.text();
    console.error('Token exchange failed:', error);
    throw new Error(`Failed to get access token: ${error}`);
  }

  const tokenData = await tokenResponse.json();
  return tokenData.access_token;
}

function pemToBinary(pem: string): ArrayBuffer {
  const b64 = pem
    .replace(/-----BEGIN PRIVATE KEY-----/, '')
    .replace(/-----END PRIVATE KEY-----/, '')
    .replace(/\s/g, '');
  
  const binaryString = atob(b64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

async function clearAndWriteSheet(
  sheetId: string,
  accessToken: string,
  headers: string[],
  rows: any[][]
): Promise<void> {
  const allData = [headers, ...rows];

  // Clear the sheet first
  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/BKMZ Google B2B Leads:clear`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  );

  // Write new data
  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/BKMZ Google B2B Leads:append?valueInputOption=RAW`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        values: allData,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.text();
    console.error('Failed to write to sheet:', error);
    throw new Error(`Failed to write to sheet: ${error}`);
  }
}
