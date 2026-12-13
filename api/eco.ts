import { createHash, randomBytes } from 'node:crypto';

const SESSION_COOKIE = 'ecosess_sid';
const HAS_SESSION_COOKIE = 'ecosess_has';
const SESSION_MAX_AGE_SEC = 60 * 60 * 24 * 90; // 90 days persistent session
const MAX_BODY_BYTES = 128 * 1024; // 128 KB max JSON payload
const SERVER_BUILD_VERSION =
  process.env.VERCEL_GIT_COMMIT_SHA ||
  process.env.VERCEL_DEPLOYMENT_ID ||
  'local-dev';

// Lightweight per-instance sliding window rate limiter to prevent spam/brute-force
const rateBuckets = new Map<string, number[]>();

function isRateLimited(bucketKey: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const cutoff = now - windowMs;
  const timestamps = (rateBuckets.get(bucketKey) || []).filter((t) => t > cutoff);
  if (timestamps.length >= maxRequests) {
    rateBuckets.set(bucketKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(bucketKey, timestamps);
  // Prevent unbounded memory growth if many unique IPs hit a warm instance
  if (rateBuckets.size > 500) {
    for (const [k, vals] of rateBuckets) {
      if (vals.length === 0 || vals[vals.length - 1] <= cutoff) {
        rateBuckets.delete(k);
      }
    }
  }
  return false;
}

interface DeviceInfo {
  deviceType: 'mobile' | 'tablet' | 'desktop';
  osName: string;
  browserName: string;
  deviceLabel: string;
  screenSize?: string;
  ip: string;
  geoCity: string;
  geoCountry: string;
  userAgent: string;
}

function getEnvConfig() {
  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/+$/, '');
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  const rpcSecret = process.env.ECO_RPC_SECRET;
  if (!supabaseUrl || !publishableKey || !rpcSecret) {
    return null;
  }
  return { supabaseUrl, publishableKey, rpcSecret };
}

function sha256Hex(input: string): string {
  return createHash('sha256').update(input, 'utf8').digest('hex');
}

function makeErrorCode(prefix: string): string {
  return `ECO-${prefix}-${randomBytes(3).toString('hex').toUpperCase()}`;
}

function parseCookies(cookieHeader: string | null): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

function isSecureRequest(req: Request): boolean {
  const proto = req.headers.get('x-forwarded-proto');
  if (proto) return proto.split(',')[0].trim().toLowerCase() === 'https';
  try {
    return new URL(req.url).protocol === 'https:';
  } catch {
    return process.env.VERCEL === '1';
  }
}

function buildAuthCookies(token: string, secure: boolean, clear = false): string[] {
  const maxAge = clear ? 0 : SESSION_MAX_AGE_SEC;
  const secFlag = secure ? '; Secure' : '';
  const sidCookie = `${SESSION_COOKIE}=${clear ? '' : encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secFlag}`;
  // Non-sensitive presence flag so unauthenticated visitors & crawlers skip /api/auth/me (0 invocations!)
  const flagCookie = `${HAS_SESSION_COOKIE}=${clear ? '' : '1'}; Path=/; SameSite=Lax; Max-Age=${maxAge}${secFlag}`;
  return [sidCookie, flagCookie];
}

function extractClientIp(req: Request): string {
  const xff = req.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return '127.0.0.1';
}

function decodeHeaderValue(val: string | null): string {
  if (!val) return '';
  try {
    return decodeURIComponent(val);
  } catch {
    return val;
  }
}

function parseUserAgent(ua: string): Pick<DeviceInfo, 'deviceType' | 'osName' | 'browserName' | 'deviceLabel'> {
  const lower = ua.toLowerCase();
  let deviceType: 'mobile' | 'tablet' | 'desktop' = 'desktop';
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) {
    deviceType = 'tablet';
  } else if (/iphone|ipod|android.*mobile|windows phone|blackberry|mobile/i.test(ua)) {
    deviceType = 'mobile';
  }

  let osName = 'Unknown OS';
  if (/iphone|ipad|ipod/i.test(ua)) osName = 'iOS';
  else if (/android/i.test(ua)) osName = 'Android';
  else if (/windows/i.test(ua)) osName = 'Windows';
  else if (/mac os x|macintosh/i.test(ua)) osName = 'macOS';
  else if (/linux/i.test(ua)) osName = 'Linux';

  let browserName = 'Browser';
  if (lower.includes('edg/')) browserName = 'Edge';
  else if (lower.includes('opr/') || lower.includes('opera')) browserName = 'Opera';
  else if (lower.includes('yabrowser')) browserName = 'Yandex';
  else if (lower.includes('samsungbrowser')) browserName = 'Samsung';
  else if (lower.includes('firefox/') || lower.includes('fxios')) browserName = 'Firefox';
  else if (lower.includes('crios') || (lower.includes('chrome/') && !lower.includes('edg/'))) browserName = 'Chrome';
  else if (lower.includes('safari/') && !lower.includes('chrome')) browserName = 'Safari';

  const hardware =
    /iphone/i.test(ua)
      ? 'iPhone'
      : /ipad/i.test(ua)
        ? 'iPad'
        : /android/i.test(ua)
          ? 'Android'
          : osName;

  return {
    deviceType,
    osName,
    browserName,
    deviceLabel: `${hardware} · ${browserName}`,
  };
}

function extractDeviceInfo(req: Request, screenSize?: string): DeviceInfo {
  const ua = req.headers.get('user-agent') || '';
  const parsed = parseUserAgent(ua);
  return {
    ...parsed,
    screenSize: typeof screenSize === 'string' ? screenSize.slice(0, 32) : undefined,
    ip: extractClientIp(req),
    geoCity: decodeHeaderValue(req.headers.get('x-vercel-ip-city')),
    geoCountry: decodeHeaderValue(req.headers.get('x-vercel-ip-country')),
    userAgent: ua.slice(0, 400),
  };
}

async function callSupabaseRpc<T = Record<string, unknown>>(
  fnName: string,
  params: Record<string, unknown>,
): Promise<T> {
  const cfg = getEnvConfig();
  if (!cfg) {
    throw new Error('ENV_MISSING');
  }
  const res = await fetch(`${cfg.supabaseUrl}/rest/v1/rpc/${fnName}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: cfg.publishableKey,
      Authorization: `Bearer ${cfg.publishableKey}`,
    },
    body: JSON.stringify({
      p_secret: cfg.rpcSecret,
      ...params,
    }),
  });

  const text = await res.text();
  if (!res.ok) {
    console.error(`[eco-api] RPC ${fnName} failed HTTP ${res.status}:`, text.slice(0, 300));
    throw new Error(`RPC_HTTP_${res.status}`);
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error('RPC_PARSE_FAILED');
  }
}

async function parseJsonBody(
  req: Request,
): Promise<{ ok: true; data: Record<string, unknown> } | { ok: false; tooLarge: true }> {
  const contentLen = Number(req.headers.get('content-length') || '0');
  if (Number.isFinite(contentLen) && contentLen > MAX_BODY_BYTES) {
    return { ok: false, tooLarge: true };
  }
  const text = await req.text();
  if (text.length > MAX_BODY_BYTES) {
    return { ok: false, tooLarge: true };
  }
  if (!text) return { ok: true, data: {} };
  try {
    const parsed = JSON.parse(text);
    return {
      ok: true,
      data: parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {},
    };
  } catch {
    return { ok: true, data: {} };
  }
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  setCookies: string[] = [],
): Response {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store, no-cache, must-revalidate',
  });
  for (const cookie of setCookies) {
    headers.append('Set-Cookie', cookie);
  }
  return new Response(JSON.stringify(body), { status, headers });
}

function resolveRoute(req: Request): string {
  const url = new URL(req.url);
  const queryRoute = url.searchParams.get('route');
  if (queryRoute) return queryRoute.replace(/^\/+|\/+$/g, '');
  const path = url.pathname.replace(/^\/api\/?/, '').replace(/^eco\/?/, '').replace(/^\/+|\/+$/g, '');
  return path;
}

export async function handleEcoRequest(req: Request): Promise<Response> {
  const method = req.method.toUpperCase();
  const route = resolveRoute(req);
  const secure = isSecureRequest(req);
  const cookies = parseCookies(req.headers.get('cookie'));
  const rawToken = cookies[SESSION_COOKIE] || '';
  const tokenHash = rawToken ? sha256Hex(rawToken) : '';
  const clientIp = extractClientIp(req);

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204 });
  }

  try {
    if (route === 'health' && method === 'GET') {
      const cfg = getEnvConfig();
      return jsonResponse({
        ok: Boolean(cfg),
        region: process.env.VERCEL_REGION || 'local',
        ts: new Date().toISOString(),
      });
    }

    if (route === 'auth/login' && method === 'POST') {
      if (isRateLimited(`login:${clientIp}`, 15, 5 * 60 * 1000)) {
        return jsonResponse(
          {
            ok: false,
            reason: 'rate_limited',
            errorCode: makeErrorCode('RATE'),
          },
          429,
        );
      }

      const parsed = await parseJsonBody(req);
      if (!parsed.ok) {
        return jsonResponse({ ok: false, reason: 'payload_too_large', errorCode: makeErrorCode('413') }, 413);
      }
      const body = parsed.data;
      const username = typeof body.username === 'string' ? body.username.trim().slice(0, 64) : '';
      const password = typeof body.password === 'string' ? body.password.slice(0, 128) : '';
      const screenSize = typeof body.screenSize === 'string' ? body.screenSize : undefined;

      const newToken = randomBytes(32).toString('hex');
      const newTokenHash = sha256Hex(newToken);
      const device = extractDeviceInfo(req, screenSize);

      const data = await callSupabaseRpc<Record<string, unknown>>('eco_rpc_login', {
        p_username: username,
        p_password: password,
        p_token_hash: newTokenHash,
        p_device: device,
      });

      if (!data.ok) {
        return jsonResponse(
          {
            ok: false,
            reason: data.reason || 'invalid_credentials',
            errorCode: data.error_code || makeErrorCode('AUTH'),
          },
          401,
        );
      }

      return jsonResponse(
        {
          ok: true,
          sessionId: data.session_id,
          user: data.user,
          progress: data.progress,
          metrics: data.metrics,
        },
        200,
        buildAuthCookies(newToken, secure, false),
      );
    }

    if (route === 'auth/me' && method === 'GET') {
      if (!tokenHash) {
        return jsonResponse(
          { ok: false, reason: 'no_session' },
          200,
          cookies[HAS_SESSION_COOKIE] ? buildAuthCookies('', secure, true) : [],
        );
      }
      const device = extractDeviceInfo(req);
      const data = await callSupabaseRpc<Record<string, unknown>>('eco_rpc_me', {
        p_token_hash: tokenHash,
        p_ip: device.ip,
        p_geo_city: device.geoCity,
        p_geo_country: device.geoCountry,
      });

      if (!data.ok) {
        return jsonResponse(
          { ok: false, reason: data.reason || 'session_invalid' },
          200,
          buildAuthCookies('', secure, true),
        );
      }

      return jsonResponse(
        {
          ok: true,
          sessionId: data.session_id,
          user: data.user,
          progress: data.progress,
          metrics: data.metrics,
          buildVersion: SERVER_BUILD_VERSION,
        },
        200,
        buildAuthCookies(rawToken, secure, false),
      );
    }

    if (route === 'auth/logout' && method === 'POST') {
      if (tokenHash) {
        await callSupabaseRpc('eco_rpc_logout', { p_token_hash: tokenHash });
      }
      return jsonResponse({ ok: true }, 200, buildAuthCookies('', secure, true));
    }

    if (route === 'sync' && method === 'POST') {
      if (!tokenHash) {
        return jsonResponse({ ok: false, reason: 'no_session' }, 401, buildAuthCookies('', secure, true));
      }
      const parsed = await parseJsonBody(req);
      if (!parsed.ok) {
        return jsonResponse({ ok: false, reason: 'payload_too_large' }, 413);
      }
      const body = parsed.data;
      const device = extractDeviceInfo(req);

      const data = await callSupabaseRpc<Record<string, unknown>>('eco_rpc_sync', {
        p_token_hash: tokenHash,
        p_progress: body.progress ?? null,
        p_presence: body.presence ?? {},
        p_study_delta_sec: typeof body.studyDeltaSec === 'number' ? Math.round(body.studyDeltaSec) : 0,
        p_events: Array.isArray(body.events) ? body.events.slice(0, 20) : [],
        p_ip: device.ip,
        p_geo_city: device.geoCity,
        p_geo_country: device.geoCountry,
      });

      if (!data.ok) {
        return jsonResponse(
          { ok: false, reason: data.reason || 'session_invalid' },
          401,
          buildAuthCookies('', secure, true),
        );
      }
      return jsonResponse(
        {
          ...data,
          buildVersion: SERVER_BUILD_VERSION,
        },
        200,
      );
    }

    if (route === 'error-report' && method === 'POST') {
      if (isRateLimited(`err:${clientIp}`, 10, 10 * 60 * 1000)) {
        return jsonResponse({ ok: true, errorCode: makeErrorCode('RATE') }, 200);
      }
      const parsed = await parseJsonBody(req);
      if (!parsed.ok) {
        return jsonResponse({ ok: false, reason: 'payload_too_large' }, 413);
      }
      const body = parsed.data;
      const device = extractDeviceInfo(req);
      const errorCode =
        typeof body.errorCode === 'string' && body.errorCode.trim()
          ? body.errorCode.trim().slice(0, 48)
          : makeErrorCode('USR');

      const data = await callSupabaseRpc<Record<string, unknown>>('eco_rpc_report_error', {
        p_token_hash: tokenHash || null,
        p_error_code: errorCode,
        p_category: typeof body.category === 'string' ? body.category : 'runtime',
        p_message: typeof body.message === 'string' ? body.message : 'Client reported error',
        p_details: body.details && typeof body.details === 'object' ? body.details : {},
        p_ip: device.ip,
        p_user_agent: device.userAgent,
      });

      return jsonResponse({ ok: true, errorCode: data.error_code || errorCode }, 200);
    }

    if (route === 'admin/dashboard' && method === 'GET') {
      if (!tokenHash) {
        return jsonResponse({ ok: false, reason: 'forbidden' }, 403);
      }
      const data = await callSupabaseRpc<Record<string, unknown>>('eco_rpc_admin_dashboard', {
        p_token_hash: tokenHash,
      });
      if (!data.ok) {
        return jsonResponse({ ok: false, reason: 'forbidden' }, 403);
      }
      return jsonResponse(
        {
          ...data,
          buildVersion: SERVER_BUILD_VERSION,
        },
        200,
      );
    }

    if (route === 'admin/action' && method === 'POST') {
      if (!tokenHash) {
        return jsonResponse({ ok: false, reason: 'forbidden' }, 403);
      }
      const parsed = await parseJsonBody(req);
      if (!parsed.ok) {
        return jsonResponse({ ok: false, reason: 'payload_too_large' }, 413);
      }
      const body = parsed.data;
      const action = typeof body.action === 'string' ? body.action : '';
      const payload = body.payload && typeof body.payload === 'object' ? body.payload : {};

      const data = await callSupabaseRpc<Record<string, unknown>>('eco_rpc_admin_action', {
        p_token_hash: tokenHash,
        p_action: action,
        p_payload: payload,
      });
      if (!data.ok) {
        const status = data.reason === 'forbidden' ? 403 : 400;
        return jsonResponse(data, status);
      }
      return jsonResponse(
        {
          ...data,
          buildVersion: SERVER_BUILD_VERSION,
        },
        200,
      );
    }

    return jsonResponse({ ok: false, reason: 'not_found', errorCode: makeErrorCode('404') }, 404);
  } catch (err) {
    const code = makeErrorCode('SRV');
    console.error(`[eco-api] ${code} (${method} /api/${route}):`, err);
    return jsonResponse(
      {
        ok: false,
        reason: 'server_error',
        errorCode: code,
      },
      500,
    );
  }
}

export async function GET(req: Request): Promise<Response> {
  return handleEcoRequest(req);
}

export async function POST(req: Request): Promise<Response> {
  return handleEcoRequest(req);
}

export async function PATCH(req: Request): Promise<Response> {
  return handleEcoRequest(req);
}

export async function DELETE(req: Request): Promise<Response> {
  return handleEcoRequest(req);
}

export async function OPTIONS(req: Request): Promise<Response> {
  return handleEcoRequest(req);
}
