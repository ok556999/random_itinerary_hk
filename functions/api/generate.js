const ALLOWED_MODELS = new Set([
  '@cf/openai/gpt-oss-120b',
  '@cf/qwen/qwen3.8-27b',
  '@cf/google/gemma-4-26b-a4b-it',
]);

const FALLBACK_MODELS = [
  '@cf/openai/gpt-oss-120b',
  '@cf/qwen/qwen3.8-27b',
  '@cf/google/gemma-4-26b-a4b-it',
];

const RANDOMNESS_GUIDES = {
  1: {
    temp: 0.35,
    desc: 'Lv.1 穩陣經典：全部挑選該區最高口碑、最受歡迎的經典地標與人氣餐廳，零風險。',
  },
  2: {
    temp: 0.55,
    desc: 'Lv.2 經典微調：約 70% 熱門人氣地點 + 30% 有口碑的特色小店。',
  },
  3: {
    temp: 0.75,
    desc: 'Lv.3 平衡探索：熱門與特色隱世地點各半，兼顧順路度與新鮮感。',
  },
  4: {
    temp: 0.95,
    desc: 'Lv.4 隱世發掘：主打本地街坊秘境、隱世小店、非主流打卡位與特色體驗。',
  },
  5: {
    temp: 1.15,
    desc: 'Lv.5 極限冒險：大膽跨界混搭、超冷門奇趣地點、破格但順路的探索路線。',
  },
};

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

function buildMessages(input) {
  const {
    district,
    date,
    weekday,
    startTime,
    endTime,
    stopCount,
    styles,
    customNote,
    randomness,
    surprise,
    excludePlaces,
    lockedStops,
    rerollIndex,
  } = input;

  const level = Math.min(5, Math.max(1, Number(randomness) || 3));
  const randomGuide = RANDOMNESS_GUIDES[level];
  const styleText = Array.isArray(styles) && styles.length > 0 ? styles.join('、') : 'Chill 慢活';

  const systemPrompt = `你是一位極熟香港 18 區地道生活、餐廳、景點、文青小店與交通路線的資深香港本地行程策劃師。
請使用地道自然的香港繁體中文回覆（可適度帶輕微港式親切口吻，例如「打卡」「歎啡」「掃街」「隱世」，但保持清晰易讀）。

你必須嚴格遵守以下規則：
1. 只輸出單一個合法的 JSON 物件，不可包含任何 Markdown 語法（不要 \`\`\`json）、不要任何額外開場白或結尾說明。
2. 所有地點必須是香港「${district}」（或緊鄰步行可達範圍）內真實存在的景點、餐廳、咖啡店或活動場所，切勿虛構店名。
3. 行程必須嚴格按照時間順序排列（由 ${startTime} 至 ${endTime}），路線需順路，並合理安排正餐／輕食時間。
4. 每個站點都必須提供該地點於「${weekday}」的合理開門與關門時間（24小時制，如 "11:00" 與 "21:30"），且行程安排的到訪時段必須落在該地點的營業時間內！
5. 精準輸出 ${stopCount} 個站點。
6. 若啟用「驚喜元素」，請在完全符合地區、時間與大致風格的前提下，把其中 1 個（若總站數 >= 5 則可 1 至 2 個）最具反差感或隱世彩蛋感的站點標記為 "isSurprise": true，並撰寫一句吊胃口但不劇透店名的 "surpriseHint"（例如：「距離上一站步行約 6 分鐘・藏身舊樓二樓嘅神秘復古空間」）。
7. 每個站點都要提供準確的 "mapQuery"（例如「南豐紗廠 荃灣 香港」），方便直接給 Google Maps 精準搜尋與規劃路線。`;

  let userPrompt = `請為我規劃一條香港「隨機行程」，條件如下：
- 地區：香港 ${district}
- 日期：${date}（${weekday}）
- 行程時間：${startTime} 至 ${endTime}
- 預計站點數：${stopCount} 個站點（需包含合適餐廳／咖啡店與景點／活動）
- 行程風格：${styleText}
- 隨機程度：${randomGuide.desc}
- 條件內帶驚喜：${surprise ? '開啟（請安排 1 至 2 個驚喜彩蛋站點）' : '關閉（所有站點 isSurprise 均為 false）'}`;

  if (customNote && String(customNote).trim()) {
    userPrompt += `\n- 用戶額外要求：${String(customNote).trim()}`;
  }

  if (Array.isArray(excludePlaces) && excludePlaces.length > 0) {
    userPrompt += `\n- 請避開以下剛才已抽過的地點（不要重複）：${excludePlaces.slice(0, 20).join('、')}`;
  }

  if (Array.isArray(lockedStops) && lockedStops.length > 0) {
    const lockedSummary = lockedStops
      .map((s) => `第 ${s.index + 1} 站：${s.name}（${s.startTime}-${s.endTime}）`)
      .join('；');
    userPrompt += `\n- 用戶已鎖定以下站點，請盡量保留其位置與時段，只重新替換未鎖定的站點並保持前後時間與路線順暢：${lockedSummary}`;
  }

  if (typeof rerollIndex === 'number' && rerollIndex >= 0) {
    userPrompt += `\n- 特別指示：用戶要求重點重抽第 ${rerollIndex + 1} 站，請為該時段換上一個全新且同樣順路的地點。`;
  }

  userPrompt += `

請嚴格按照以下 JSON 結構回覆：
{
  "title": "精簡有魅力的行程標題（15字以內）",
  "summary": "一句話概括整條路線的氛圍與亮點（35字以內）",
  "district": "${district}",
  "stops": [
    {
      "name": "真實地點或餐廳名稱",
      "category": "餐廳" | "咖啡店" | "景點" | "藝文" | "活動" | "打卡" | "購物",
      "startTime": "HH:MM",
      "endTime": "HH:MM",
      "openTime": "HH:MM",
      "closeTime": "HH:MM",
      "hoursNote": "例如：星期六正常營業（建議出發前確認）",
      "reason": "具體推介原因，說明亮點與為何符合所選風格（35-65字）",
      "address": "香港簡明地址或鄰近港鐵站出口",
      "mapQuery": "地點名稱 ${district} 香港",
      "travelFromPrev": "首站填「行程起點」，其餘站點填例如「步行約 8 分鐘」或「搭港鐵／巴士約 12 分鐘」",
      "isSurprise": false,
      "surpriseHint": ""
    }
  ]
}`;

  return [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ];
}

function extractTextFromAiResult(result) {
  if (!result) return '';
  if (typeof result === 'string') return result;
  if (typeof result.output_text === 'string' && result.output_text.trim()) {
    return result.output_text;
  }
  // OpenAI Responses API shape (used by @cf/openai/gpt-oss-120b on Cloudflare Workers AI)
  if (Array.isArray(result.output)) {
    const messageItems = result.output.filter(
      (item) => item && (item.type === 'message' || Array.isArray(item.content))
    );
    const texts = [];
    for (const item of messageItems) {
      if (typeof item.content === 'string') {
        texts.push(item.content);
      } else if (Array.isArray(item.content)) {
        for (const part of item.content) {
          if (part && typeof part.text === 'string') {
            texts.push(part.text);
          } else if (part && typeof part.output_text === 'string') {
            texts.push(part.output_text);
          }
        }
      }
    }
    if (texts.length > 0) return texts.join('\n');
  }
  if (typeof result.response === 'string') return result.response;
  if (result.response && typeof result.response === 'object') {
    return JSON.stringify(result.response);
  }
  if (Array.isArray(result.choices) && result.choices[0]?.message?.content) {
    return result.choices[0].message.content;
  }
  if (result.result) {
    return extractTextFromAiResult(result.result);
  }
  return '';
}

function parseJsonSafely(rawText) {
  if (!rawText) throw new Error('AI 回應內容為空');
  let cleaned = rawText.trim();
  // Strip <think>...</think> reasoning blocks if present
  cleaned = cleaned.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();
  // Strip markdown code fences if present
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('無法解析 AI 回傳的 JSON 格式');
  }
}

async function runCloudflareAi(env, model, messages, temperature) {
  const aiPayload = {
    messages,
    temperature,
    max_tokens: 4096,
  };
  if (model.includes('gpt-oss')) {
    aiPayload.reasoning_effort = 'low';
  }

  if (env && env.AI && typeof env.AI.run === 'function') {
    return await env.AI.run(model, aiPayload);
  }

  if (env && env.CF_ACCOUNT_ID && env.CF_API_TOKEN) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/ai/run/${model}`;
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.CF_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(aiPayload),
    });

    if (!resp.ok) {
      const errBody = await resp.text();
      throw new Error(`Cloudflare AI REST 錯誤 (${resp.status}): ${errBody.slice(0, 200)}`);
    }
    return await resp.json();
  }

  return null;
}

export async function onRequestPost(context) {
  try {
    const { request, env } = context;
    const body = await request.json();

    if (!body || !body.district || !body.startTime || !body.endTime) {
      return jsonResponse({ error: '缺少必要行程條件（地區、開始時間或結束時間）' }, 400);
    }

    const hasAiBinding = Boolean(env && env.AI && typeof env.AI.run === 'function');
    const hasRestCreds = Boolean(env && env.CF_ACCOUNT_ID && env.CF_API_TOKEN);

    if (!hasAiBinding && !hasRestCreds) {
      return jsonResponse({
        mode: 'demo_required',
        message: '尚未偵測到 Cloudflare Workers AI 綁定，前端將自動切換至本地示範模式。',
      });
    }

    const requestedModel = ALLOWED_MODELS.has(body.model)
      ? body.model
      : '@cf/openai/gpt-oss-120b';

    const modelsToTry = [
      requestedModel,
      ...FALLBACK_MODELS.filter((m) => m !== requestedModel),
    ];

    const level = Math.min(5, Math.max(1, Number(body.randomness) || 3));
    const temperature = RANDOMNESS_GUIDES[level].temp;
    const messages = buildMessages(body);

    let lastError = null;
    for (const model of modelsToTry) {
      try {
        const rawResult = await runCloudflareAi(env, model, messages, temperature);
        const text = extractTextFromAiResult(rawResult);
        const parsed = parseJsonSafely(text);

        if (!parsed || !Array.isArray(parsed.stops) || parsed.stops.length === 0) {
          throw new Error('AI 未回傳有效站點列表');
        }

        return jsonResponse({
          mode: 'cloudflare_ai',
          modelUsed: model,
          itinerary: {
            title: parsed.title || `${body.district}隨機漫遊`,
            summary: parsed.summary || `由 AI 為你即興編排的 ${body.district} 專屬行程`,
            district: parsed.district || body.district,
            stops: parsed.stops.map((stop, idx) => ({
              id: `stop-${Date.now()}-${idx}`,
              name: String(stop.name || `精選站點 ${idx + 1}`),
              category: String(stop.category || '景點'),
              startTime: String(stop.startTime || body.startTime),
              endTime: String(stop.endTime || body.endTime),
              openTime: String(stop.openTime || '10:00'),
              closeTime: String(stop.closeTime || '21:00'),
              hoursNote: String(stop.hoursNote || '建議出發前於 Google Maps 核實最新營業時間'),
              reason: String(stop.reason || '符合你的風格設定，路線順路值得一試。'),
              address: String(stop.address || `${body.district}，香港`),
              mapQuery: String(stop.mapQuery || `${stop.name} ${body.district} 香港`),
              travelFromPrev: idx === 0 ? '行程起點' : String(stop.travelFromPrev || '步行約 8 分鐘'),
              isSurprise: Boolean(body.surprise && stop.isSurprise),
              surpriseHint:
                body.surprise && stop.isSurprise
                  ? String(stop.surpriseHint || '條件內的隱藏彩蛋，點擊揭曉神秘地點！')
                  : '',
            })),
          },
        });
      } catch (err) {
        lastError = err;
        console.warn(`Model ${model} failed:`, err?.message || err);
      }
    }

    return jsonResponse(
      {
        error: `Cloudflare Workers AI 生成失敗：${lastError?.message || '請稍後再試'}`,
      },
      502
    );
  } catch (err) {
    return jsonResponse(
      { error: `請求處理錯誤：${err?.message || '無效的 JSON 請求'}` },
      400
    );
  }
}
