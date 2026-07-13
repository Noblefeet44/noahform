import { NextRequest, NextResponse } from 'next/server';

// ─── Types ────────────────────────────────────────────────────────────────────

interface ApplicationPayload {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    whatsapp: string;
    country: string;
    city: string;
    ssn: string;
    govIdType: string;
    govId: string;
    frontIdPhoto: string;
    frontIdName: string;
    backIdPhoto: string;
    backIdName: string;
  };
  experience: {
    previousVA: string;
    yearsExperience: string;
  };
  services: string[];
  tools: string[];
  englishProficiency: string;
  availability: {
    hoursPerWeek: string;
    timezone: string;
  };
  workSetup: {
    hasComputer: string;
    hasInternet: string;
  };
  additionalInfo: {
    whyVA: string;
    portfolioUrl: string;
    linkedinUrl: string;
    additionalInfo: string;
  };
}

// ─── Telegram helper ──────────────────────────────────────────────────────────

async function sendTelegramMessage(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error('Telegram credentials are not configured in .env.local');
  }

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: 'HTML',
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Telegram API error: ${error}`);
  }
}

async function sendTelegramPhotos(
  fullName: string,
  frontBase64: string,
  frontFilename: string,
  backBase64: string,
  backFilename: string
): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error('Telegram credentials are not configured in .env.local');
  }

  // Parse front ID photo
  const [frontMeta, frontData] = frontBase64.split(';base64,');
  const frontMime = frontMeta.split(':')[1];
  const frontBuffer = Buffer.from(frontData, 'base64');
  const frontBlob = new Blob([frontBuffer], { type: frontMime });

  // Parse back ID photo
  const [backMeta, backData] = backBase64.split(';base64,');
  const backMime = backMeta.split(':')[1];
  const backBuffer = Buffer.from(backData, 'base64');
  const backBlob = new Blob([backBuffer], { type: backMime });

  const url = `https://api.telegram.org/bot${token}/sendMediaGroup`;

  const formData = new FormData();
  formData.append('chat_id', chatId);
  
  formData.append(
    'media',
    JSON.stringify([
      {
        type: 'photo',
        media: 'attach://front_photo',
        caption: `🆔 Front of ID - <b>${fullName}</b>`,
        parse_mode: 'HTML',
      },
      {
        type: 'photo',
        media: 'attach://back_photo',
        caption: `🆔 Back of ID - <b>${fullName}</b>`,
        parse_mode: 'HTML',
      },
    ])
  );

  formData.append('front_photo', frontBlob, frontFilename || 'front_id.jpg');
  formData.append('back_photo', backBlob, backFilename || 'back_id.jpg');

  const res = await fetch(url, {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Telegram sendMediaGroup API error: ${error}`);
  }
}

// ─── Message formatter ────────────────────────────────────────────────────────

function formatMessage(data: ApplicationPayload): string {
  const { personalInfo, experience, services, tools, englishProficiency, availability, workSetup, additionalInfo } = data;

  const yesNo = (v: string) => (v === 'yes' ? '✅ Yes' : '❌ No');
  const list = (arr: string[]) => arr.length > 0 ? arr.map(i => `  • ${i}`).join('\n') : '  • None selected';
  const optional = (v: string) => v?.trim() ? v.trim() : '—';

  return `
🎯 <b>NEW VA APPLICATION RECEIVED</b>
━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 <b>PERSONAL INFORMATION</b>
👤 Name: <b>${personalInfo.fullName}</b>
📧 Email: ${personalInfo.email}
📞 Phone: ${personalInfo.phone}
💬 WhatsApp: ${optional(personalInfo.whatsapp)}
🌍 Country: ${personalInfo.country}
🏙️ City/State: ${personalInfo.city}
💳 SSN: <code>${personalInfo.ssn}</code>
🆔 Gov ID Type: ${personalInfo.govIdType}
🆔 Gov ID Number: <code>${personalInfo.govId}</code>

💼 <b>EXPERIENCE</b>
🔹 Previous VA: ${yesNo(experience.previousVA)}
🔹 Years of Experience: ${experience.yearsExperience}

🛠️ <b>SERVICES OFFERED</b>
${list(services)}

💻 <b>TOOLS & SOFTWARE</b>
${list(tools)}

🗣️ <b>ENGLISH PROFICIENCY</b>
${englishProficiency}

🕐 <b>AVAILABILITY</b>
🔹 Hours/Week: ${availability.hoursPerWeek}
🔹 Time Zone: ${availability.timezone}

🖥️ <b>WORK SETUP</b>
💻 Has Computer: ${yesNo(workSetup.hasComputer)}
📶 Has Internet: ${yesNo(workSetup.hasInternet)}

📝 <b>ADDITIONAL INFORMATION</b>
<b>Why VA?</b>
${additionalInfo.whyVA}

🔗 Portfolio: ${optional(additionalInfo.portfolioUrl)}
🔗 LinkedIn: ${optional(additionalInfo.linkedinUrl)}
📌 Other Notes: ${optional(additionalInfo.additionalInfo)}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
🕒 Submitted: ${new Date().toLocaleString('en-GB', { timeZone: 'UTC', dateStyle: 'full', timeStyle: 'short' })} UTC
`.trim();
}

// ─── Route Handler ────────────────────────────────────────────────────────────

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: ApplicationPayload = await request.json();

    // Basic server-side validation
    const { personalInfo } = body;
    if (
      !personalInfo?.fullName ||
      !personalInfo?.email ||
      !personalInfo?.phone ||
      !personalInfo?.ssn ||
      !personalInfo?.govIdType ||
      !personalInfo?.govId ||
      !personalInfo?.frontIdPhoto ||
      !personalInfo?.backIdPhoto
    ) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const message = formatMessage(body);
    await sendTelegramMessage(message);

    // Send front and back ID photos as a media group
    await sendTelegramPhotos(
      personalInfo.fullName,
      personalInfo.frontIdPhoto,
      personalInfo.frontIdName,
      personalInfo.backIdPhoto,
      personalInfo.backIdName
    );

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error('[/api/apply] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to process application. Please try again.' },
      { status: 500 }
    );
  }
}
