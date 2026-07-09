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
    if (!personalInfo?.fullName || !personalInfo?.email || !personalInfo?.phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields.' },
        { status: 400 }
      );
    }

    const message = formatMessage(body);
    await sendTelegramMessage(message);

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    console.error('[/api/apply] Error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to process application. Please try again.' },
      { status: 500 }
    );
  }
}
