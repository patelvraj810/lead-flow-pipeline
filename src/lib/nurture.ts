// Email nurture sequence templates
export interface NurtureStep {
  dayOffset: number;
  subject: string;
  body: string;
}

export const DEFAULT_NURTURE_SEQUENCE: NurtureStep[] = [
  {
    dayOffset: 0,
    subject: 'Welcome! Let\'s find your perfect home 🏠',
    body: `Hi {{name}},

Thanks for reaching out! I'm excited to help you find exactly what you're looking for.

Based on your interest in {{property_interest}} in {{preferred_location}}, I've already started pulling together some options that match your criteria.

Here's what happens next:
1. I'll review your preferences and match you with the best properties
2. You'll receive curated listings over the next few days
3. We can schedule a free consultation call at any time

Feel free to reply with any questions!

Best,
Your Real Estate Team`,
  },
  {
    dayOffset: 2,
    subject: 'Quick question about your home search',
    body: `Hi {{name}},

Just checking in! Have you had a chance to look at the market in {{preferred_location}}?

A few quick questions to help me narrow things down:
- What's your ideal timeline?
- Any must-haves vs nice-to-haves?
- Have you been pre-approved for a mortgage?

No pressure — I'm here whenever you're ready.

Best,
Your Real Estate Team`,
  },
  {
    dayOffset: 5,
    subject: 'Top 5 listings matching your criteria 🏡',
    body: `Hi {{name}},

I've found some great properties that match what you're looking for!

Here are 5 standout options in {{preferred_location}}:

{{listings}}

Want to schedule a viewing? Just reply to this email or book a call directly:
{{booking_link}}

Best,
Your Real Estate Team`,
  },
  {
    dayOffset: 8,
    subject: 'Don\'t miss out — market is moving fast',
    body: `Hi {{name}},

The market in {{preferred_location}} is heating up! Several listings in your budget range have gone under contract this week.

If you're serious about finding a home soon, I'd recommend we connect soon. Even a quick 15-minute call can make a big difference.

Book a time here: {{booking_link}}

Best,
Your Real Estate Team`,
  },
  {
    dayOffset: 14,
    subject: 'Still looking for your dream home?',
    body: `Hi {{name}},

It's been a couple of weeks since we connected. I wanted to check in and see if you're still actively searching.

If so, I have some new listings that just hit the market. If your plans have changed, no worries — just let me know and I'll update your preferences.

Either way, I'm here to help!

Best,
Your Real Estate Team`,
  },
];

export function personalizeTemplate(template: string, data: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) => data[key] || `[${key}]`);
}