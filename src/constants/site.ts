/**
 * Site-wide content for the Base website: contact details, products and
 * the Kenya price list (25 November 2026, KES, excluding 16% VAT).
 * Update copy and prices here; pages read from this file.
 */

export const CONTACT = {
  phoneDisplay: '0183 240 758',
  phoneIntl: '+254 183 240 758',
  whatsapp: '254183240758',
  email: 'info@basepoint.co.ke',
  community: 'community@basepoint.co.ke',
  address: ['CMS Africa, Chania Avenue', 'Kilimani, Nairobi'],
  company: 'BasepointCloud Ltd.',
};

/** Sign-in for existing customers (the Base web app). */
export const LOGIN_URL = 'https://app.basepoint.co.ke/login';

export const waLink = (text?: string) =>
  `https://wa.me/${CONTACT.whatsapp}${
    text ? `?text=${encodeURIComponent(text)}` : ''
  }`;

/**
 * Admin portal API that receives website sign-ups.
 * The form posts to `${SIGNUP_API}/tenants/self-signup`, which creates the
 * tenant awaiting activation in the tenant portal.
 * Defaults to production; set SIGNUP_API_URL at build time to use another
 * API (for example http://localhost:3010 when testing locally).
 */
export const SIGNUP_API: string =
  (process.env.SIGNUP_API_URL as string) || 'https://api.admin.reliatech.co.ke';

export const fmt = (n: number) => Math.round(n).toLocaleString('en-KE');
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------------------------------------------------------------- */
/* Products                                                          */
/* ---------------------------------------------------------------- */

export type Kpi = [label: string, value: string, delta?: string];
export type Row = [label: string, value: string, state?: 'ok' | 'warn'];

export interface Product {
  key: string;
  path: string;
  name: string; // shown as "Base {name}" unless standalone
  standalone?: boolean; // e.g. "Biashara AI" is not prefixed with Base
  tag: string;
  short: string;
  from: string;
  seo: { title: string; description: string; keywords: string };
  h1: [string, string]; // [plain, highlighted]
  lede: string;
  screen: { title: string; kpis: Kpi[]; rows: Row[] };
  problem: { title: string; text: string };
  solution: { title: string; points: string[] };
  features: [string, string][];
  who: [string, string][];
  prices?: { n: string; p: string; note: string }[];
  pricingTab?: string;
  faq: [string, string][];
}

export const PRODUCTS: Product[] = [
  {
    key: 'duka',
    path: '/base-duka',
    name: 'Duka',
    tag: 'POS & inventory',
    short: 'Sell at the counter, the table or online from one stock count.',
    from: 'From KES 2,000 / branch',
    seo: {
      title: 'Base Duka | POS & Inventory for Kenyan Shops and Restaurants',
      description:
        'Base Duka is a point of sale and inventory system for Kenyan retail, restaurants and hotels. Works offline, prints to thermal printers and signs every receipt with KRA eTIMS.',
      keywords:
        'Base Duka, POS Kenya, restaurant POS Nairobi, inventory software Kenya, eTIMS POS, offline POS',
    },
    h1: ['Run the counter ', 'without the ledger book.'],
    lede: 'Sell, print receipts, track stock and close the day from one screen. Keeps working when the internet drops.',
    screen: {
      title: 'Today · Westlands branch',
      kpis: [
        ['Sales', '48,200', '+12%'],
        ['Orders', '63'],
        ['Avg. ticket', '765'],
      ],
      rows: [
        ['Cash', '18,400'],
        ['Card', '22,300'],
        ['Bank transfer', '7,500'],
        ['eTIMS receipts signed', '63 / 63', 'ok'],
        ['Low stock: milk, chicken', '2 items', 'warn'],
      ],
    },
    problem: {
      title: 'Stock walks out and nobody can say when.',
      text: 'Paper books and memory work until the shop gets busy. Then stock goes missing, end-of-day totals never match the drawer, and you only find out at month end.',
    },
    solution: {
      title: 'Every sale moves stock and money at once.',
      points: [
        'Each receipt reduces stock by the exact quantity',
        'End-of-day totals by cashier and payment type',
        'Low-stock alerts per item and per branch',
        'Every sale signed with KRA eTIMS',
      ],
    },
    features: [
      [
        'Tills that work offline',
        'Keep selling when the network drops. Orders sync when it returns, with no duplicates.',
      ],
      [
        'Receipt and kitchen printing',
        'The Base print agent finds USB and network thermal printers and routes each ticket to the right station.',
      ],
      [
        'Tables and kitchen',
        'Table plan, waiter orders on a phone, split bills, food to the kitchen and drinks to the bar.',
      ],
      [
        'Branches and transfers',
        'One stock count across shops. Move stock between branches with a delivery note.',
      ],
      [
        'Suppliers and purchasing',
        'Purchase orders, goods received and supplier balances on Business and Pro.',
      ],
      [
        'Hospital mode',
        'Patient records, lab orders, batch tracking and insurance claims for clinics and pharmacies.',
      ],
    ],
    who: [
      [
        'Shops and supermarkets',
        'Barcode tills, price checks and stock that stays right.',
      ],
      [
        'Restaurants, cafés and bars',
        'Orders to the right printer, split bills, shift close per waiter.',
      ],
      [
        'Hotels and clinics',
        'Room charges, folios, patient and pharmacy workflows.',
      ],
    ],
    prices: [
      { n: 'Starter', p: '2,000', note: 'Per branch · 1 branch max' },
      { n: 'Business', p: '3,000', note: 'Per branch · up to 5 branches' },
      { n: 'Pro', p: '6,500', note: 'Per branch · unlimited users' },
      { n: 'Enterprise', p: 'Quote', note: 'Large chains' },
    ],
    pricingTab: 'duka',
    faq: [
      [
        'Do I need internet all day?',
        'No. On-premise Duka runs on your branch computer and keeps selling offline. Cloud tills also queue sales when the connection drops and sync later.',
      ],
      [
        'Which printers work?',
        'Most 80mm and 58mm thermal receipt printers over USB or network. We connect compatible models during setup.',
      ],
      [
        'Is eTIMS included?',
        'Yes on Business, Pro and Enterprise. On Starter it is KES 500 per branch a month.',
      ],
    ],
  },
  {
    key: 'pesa',
    path: '/base-pesa',
    name: 'Pesa',
    tag: 'Accounting',
    short: 'Books that fill themselves from sales, payroll and expenses.',
    from: 'Free plan available',
    seo: {
      title: 'Base Pesa | Accounting Software for Kenyan Businesses',
      description:
        'Base Pesa is double-entry accounting that fills itself from your sales, payroll and expenses. Invoices, bank reconciliation, eTIMS and reports. Free plan available.',
      keywords:
        'Base Pesa, accounting software Kenya, bookkeeping Kenya, bank reconciliation, eTIMS invoicing, QuickBooks alternative Kenya',
    },
    h1: ['Books that ', 'balance themselves.'],
    lede: 'Every sale, expense and payslip posts to the ledger as it happens. Reconcile the bank in minutes and know your profit any day of the month.',
    screen: {
      title: 'Profit & loss · November',
      kpis: [
        ['Revenue', '1.42M', '+8%'],
        ['Expenses', '0.96M'],
        ['Net profit', '460K', '+14%'],
      ],
      rows: [
        ['Sales (from Duka)', '1,420,500'],
        ['Cost of goods', '−612,300'],
        ['Salaries (from Bandu)', '−284,000'],
        ['Bank reconciled', '28 Nov', 'ok'],
        ['Invoices over 30 days', '84,200', 'warn'],
      ],
    },
    problem: {
      title: 'The numbers arrive after the decisions.',
      text: 'Most small businesses only see real figures when the accountant closes the year. Lenders and suppliers ask for records you do not have, so good businesses look risky.',
    },
    solution: {
      title: 'Clean books, kept daily, ready to share.',
      points: [
        'Sales, payroll and expenses post automatically',
        'Bank statements matched in minutes',
        'Profit and loss, balance sheet and cash flow on demand',
        'Records a lender or auditor can read',
      ],
    },
    features: [
      [
        'Invoices and receipts',
        'Quotes to invoice, sales receipts and customer statements, issued through eTIMS.',
      ],
      [
        'Chart of accounts',
        'A Kenyan chart of accounts ready to use, with journals when you need them.',
      ],
      [
        'Bank reconciliation',
        'Import statements and match transactions in a few clicks.',
      ],
      [
        'Supplier bills',
        'Bills, debit and credit notes, and what you owe each supplier.',
      ],
      [
        'Assets and multi-currency',
        'Asset register, depreciation and foreign currency accounts on Pro.',
      ],
      ['Audit trail', 'Who changed what and when, for every entry, on Pro.'],
    ],
    who: [
      ['Owners', 'See profit and cash without waiting for month end.'],
      [
        'Accountants',
        'Clean, reconciled books from every branch in one place.',
      ],
      [
        'Growing companies',
        'Records that stand up to lenders, investors and KRA.',
      ],
    ],
    prices: [
      { n: 'Free', p: '0', note: '1 user · invoices & expenses' },
      { n: 'Starter', p: '1,500', note: '2 users · journals' },
      { n: 'Business', p: '2,500', note: '5 users · bank rec' },
      { n: 'Pro', p: '4,500', note: 'Unlimited users' },
    ],
    pricingTab: 'pesa',
    faq: [
      [
        'Is the free plan really free?',
        'Yes, with no time limit. It covers invoices, sales receipts, expenses and customers for one user.',
      ],
      [
        'Does it work with Duka?',
        'Yes. Duka sales post to Pesa automatically, with cost of goods and VAT.',
      ],
      [
        'Can my accountant use it?',
        'Yes. Add them as a user with accountant permissions.',
      ],
    ],
  },
  {
    key: 'bandu',
    path: '/base-bandu',
    name: 'Bandu',
    tag: 'HR & payroll',
    short: 'Payroll with PAYE, NSSF, SHIF and Housing Levy worked out.',
    from: 'Free up to 4 staff',
    seo: {
      title: 'Base Bandu | Payroll & HR Software Kenya (PAYE, NSSF, SHIF)',
      description:
        'Base Bandu runs Kenyan payroll with PAYE, NSSF, SHIF, Housing Levy and NITA calculated for you. Payslips, leave and attendance. Free up to 4 staff.',
      keywords:
        'Base Bandu, payroll software Kenya, PAYE calculator, SHIF payroll, Housing Levy payroll, HR software Kenya',
    },
    h1: ['Payroll done ', 'before lunch.'],
    lede: 'Statutory deductions calculated for you, payslips sent to every phone, and leave and attendance in the same place.',
    screen: {
      title: 'Payslip · Wanjiru K. · November',
      kpis: [
        ['Gross', '65,000'],
        ['Deductions', '16,547'],
        ['Net pay', '48,453'],
      ],
      rows: [
        ['PAYE', '9,884.60'],
        ['NSSF', '3,900.00'],
        ['SHIF 2.75%', '1,787.50'],
        ['Housing Levy 1.5%', '975.00'],
        ['Payslip sent to Base One App', 'Delivered', 'ok'],
      ],
    },
    problem: {
      title: 'Payroll eats days and still gets audited.',
      text: 'Rates change, spreadsheets break and one wrong formula means penalties. Staff ask for payslips you have to print and chase.',
    },
    solution: {
      title: 'Current rates, applied every month.',
      points: [
        'PAYE, NSSF, SHIF, Housing Levy and NITA calculated',
        'Payslips delivered to each employee in Base One App',
        'Leave and attendance feed straight into pay',
        'Payroll posts to Pesa on Pro',
      ],
    },
    features: [
      [
        'Statutory deductions',
        'Current KRA and SHA tables, applied automatically.',
      ],
      [
        'Payslips',
        'Generated for everyone in one run and available on the phone.',
      ],
      [
        'Attendance',
        'Clock in and out from Base One App, with shift schedules.',
      ],
      ['Leave', 'Leave policies, balances, requests and approvals.'],
      [
        'Leave calendar and HR reports',
        'See who is away and track headcount and costs on Pro.',
      ],
      ['Bands up to 300 staff', 'Pay by team size, from free up to Pro 300.'],
    ],
    who: [
      ['Small teams', 'Free for up to 4 staff, with full statutory payroll.'],
      [
        'Shift businesses',
        'Restaurants, retail and hotels with rotas and attendance.',
      ],
      ['Growing companies', 'Up to 300 staff on published prices.'],
    ],
    prices: [
      { n: 'Free', p: '0', note: '1–4 staff' },
      { n: 'Starter', p: '1,300', note: '5–10 staff' },
      { n: 'Business', p: '2,200', note: '11–25 staff' },
      { n: 'Pro', p: '2,700', note: '26–50 staff, bands to 300' },
    ],
    pricingTab: 'bandu',
    faq: [
      [
        'How is Bandu priced?',
        'By the number of staff on payroll, per business. Bands run from Free (1–4) to Pro 300 (251–300), and over 300 staff is by quote.',
      ],
      [
        'Do deductions stay current?',
        'Yes. We update the KRA and SHA tables when rates change.',
      ],
      [
        'Can staff see their payslips?',
        'Yes, in Base One App on Android or the web.',
      ],
    ],
  },
  {
    key: 'mteja',
    path: '/base-mteja',
    name: 'Mteja',
    tag: 'CRM & WhatsApp',
    short: 'One inbox for WhatsApp and Instagram. Turn chats into orders.',
    from: 'From KES 1,500',
    seo: {
      title: 'Base Mteja | WhatsApp CRM & Customer Inbox for Kenyan Businesses',
      description:
        'Base Mteja puts WhatsApp, Instagram and marketplace chats in one inbox. Turn chats into orders, track leads and send campaigns to customers who buy.',
      keywords:
        'Base Mteja, WhatsApp CRM Kenya, customer inbox, sales CRM Kenya, WhatsApp marketing, leads management',
    },
    h1: ['Every customer chat, ', 'one inbox.'],
    lede: 'Answer WhatsApp and Instagram from one place, turn a chat into an order, and follow up the leads that matter.',
    screen: {
      title: 'Inbox · 12 open',
      kpis: [
        ['Open chats', '12'],
        ['Replied < 5 min', '86%', '+9%'],
        ['Won this week', '31'],
      ],
      rows: [
        ['Amina · "Do you deliver to Kilimani?"', 'WhatsApp'],
        ['Brian · quote for 20 chairs', 'Lead', 'ok'],
        ['Grace · order #4182', 'Converted', 'ok'],
        ['Unassigned for 2 hours', '3 chats', 'warn'],
      ],
    },
    problem: {
      title: 'Sales are lost in personal phones.',
      text: 'Orders come in on the owner’s WhatsApp, an assistant’s Instagram and a marketplace app. Nobody sees the whole picture and slow replies cost sales.',
    },
    solution: {
      title: 'Shared inbox, tracked to the sale.',
      points: [
        'All chats in one inbox, shared by your team',
        'Turn a chat into a quote or order in Duka',
        'Leads, follow-ups and an activity calendar',
        'Campaigns to customers who actually buy',
      ],
    },
    features: [
      ['WhatsApp inbox', 'One business number, shared by your agents.'],
      [
        'Chat to order',
        'Create quotes and orders without leaving the conversation.',
      ],
      ['Leads and pipeline', 'Track every lead from first message to sale.'],
      ['Campaigns', 'Send offers to customer groups on Business and Pro.'],
      [
        'Targets and budgets',
        'Sales targets per agent and CRM reports on Pro.',
      ],
      [
        'Marketplace',
        'Sell through the WhatsApp marketplace on Business and Pro.',
      ],
    ],
    who: [
      ['Online sellers', 'Shops that sell through WhatsApp and Instagram.'],
      ['Service businesses', 'Salons, clinics and agents who book by chat.'],
      ['Sales teams', 'Shared leads, targets and follow-ups.'],
    ],
    prices: [
      { n: 'Starter', p: '1,500', note: '2 agents · 1 number' },
      { n: 'Business', p: '2,500', note: '+3 agents · campaigns' },
      { n: 'Pro', p: '5,000', note: '+10 agents · targets' },
      { n: 'Enterprise', p: 'Quote', note: 'More agents & numbers' },
    ],
    pricingTab: 'mteja',
    faq: [
      [
        'How are messages charged?',
        'WhatsApp and SMS messages are billed at cost plus a small margin.',
      ],
      ['Can I add agents?', 'Yes, KES 500 per extra agent a month.'],
      [
        'Does it connect to Duka?',
        'Yes. Orders created in a chat go straight to Duka.',
      ],
    ],
  },
  {
    key: 'dala',
    path: '/base-dala',
    name: 'Dala',
    tag: 'Property',
    short: 'Units, leases and rent tracking for landlords and agents.',
    from: 'Priced by units',
    seo: {
      title: 'Base Dala | Property Management Software Kenya',
      description:
        'Base Dala helps landlords and letting agents manage units, leases, rent tracking, arrears and maintenance across all their buildings.',
      keywords:
        'Base Dala, property management Kenya, rent tracking software, landlord software Nairobi, letting agent software',
    },
    h1: ['Every unit, lease ', 'and shilling of rent.'],
    lede: 'Occupancy, rent roll, arrears and maintenance across all your buildings, with tenants reminded automatically.',
    screen: {
      title: 'Rent roll · December',
      kpis: [
        ['Occupancy', '94%'],
        ['Received', '2.18M', '+3%'],
        ['Arrears', '146K'],
      ],
      rows: [
        ['Block A · 24 units', 'Paid', 'ok'],
        ['Block B · 18 units', '2 late', 'warn'],
        ['Unit B7 lease renewal', '14 Dec'],
        ['Maintenance requests', '3 open'],
      ],
    },
    problem: {
      title: 'Rent tracking lives in notebooks and bank SMSs.',
      text: 'Matching deposits to tenants takes days, arrears grow quietly and maintenance requests get lost between caretakers and landlords.',
    },
    solution: {
      title: 'Know who is up to date at a glance.',
      points: [
        'Rent received recorded against each tenant and unit',
        'Automatic reminders by SMS and email',
        'Lease terms, renewals and deposits on record',
        'Maintenance requests with costs',
      ],
    },
    features: [
      ['Units and leases', 'Occupancy, lease terms, deposits and renewals.'],
      ['Rent roll', 'What is due, paid and late for every unit.'],
      ['Arrears', 'Automatic reminders and statements per tenant.'],
      ['Maintenance', 'Requests, assignments and costs per building.'],
      ['Commissions', 'Agent earnings on lettings and sales.'],
      ['Unit sales', 'Track off-plan and completed unit sales.'],
    ],
    who: [
      ['Landlords', 'One view of every building you own.'],
      ['Letting agents', 'Manage portfolios for several owners.'],
      ['Developers', 'Unit sales and handover tracking.'],
    ],
    prices: [
      { n: 'Starter', p: '3,000', note: '1–50 units · 3 users' },
      { n: 'Business', p: '5,500', note: '51–150 units · 10 users' },
      { n: 'Pro', p: '10,000', note: '151–500 units · off-plan sales' },
      { n: 'Enterprise', p: 'By quote', note: 'Over 500 units' },
    ],
    pricingTab: 'dala',
    faq: [
      [
        'How much does Dala cost?',
        'It depends on how many units you manage, with Starter, Business and Pro plans and a custom quote over 500 units. Current prices are on the pricing page, and the first month is free.',
      ],
      [
        'What counts as a unit?',
        'Every house, flat, shop, office or plot you add, whether it is let, vacant or for sale.',
      ],
      [
        'Does Dala collect rent?',
        'No. Tenants pay you as they do today. You record what you receive, and Dala tracks balances and arrears.',
      ],
      [
        'Can I manage several owners?',
        'Yes, agents can manage portfolios for many landlords.',
      ],
    ],
  },
  {
    key: 'one',
    path: '/base-one',
    name: 'One App',
    tag: 'Mobile app for your team',
    short: 'One app for every staff member, on Android and the web.',
    from: 'Android · Web',
    seo: {
      title: 'Base One App | Staff Self-Service App for Android and Web',
      description:
        'Base One App gives every staff member payslips, leave, attendance, orders and customer chats in one mobile app. Sign in with your company code.',
      keywords:
        'Base One App, employee self service app Kenya, payslip app, staff attendance app, mobile POS app',
    },
    h1: ['Your whole team, ', 'in one app.'],
    lede: 'Staff sign in with your company code and see only what their role allows: payslips, leave, attendance, orders and customer chats.',
    screen: {
      title: 'Base One · Wanjiru',
      kpis: [
        ['Leave left', '12 days'],
        ['This week', '38 h'],
        ['Orders today', '17'],
      ],
      rows: [
        ['November payslip', 'Ready', 'ok'],
        ['Leave request 23–24 Dec', 'Approved', 'ok'],
        ['Clocked in', '07:58'],
        ['New chat from Amina', 'Reply'],
      ],
    },
    problem: {
      title: 'Staff questions land on the owner’s phone.',
      text: '“Where is my payslip?” “How many leave days do I have?” Every request becomes a call, a printout or a WhatsApp thread.',
    },
    solution: {
      title: 'Answers in every employee’s pocket.',
      points: [
        'Payslips and leave balances on the phone',
        'Clock in and out for attendance',
        'Take orders and sell from Duka',
        'Answer customer chats from Mteja',
      ],
    },
    features: [
      [
        'Company code sign-in',
        'Staff join your workspace with your company code.',
      ],
      ['Secure sign-in', 'Password, PIN, email code or authenticator app.'],
      ['Payslips and leave', 'From Bandu: payslips, balances and requests.'],
      ['Attendance', 'Clock in and out, see shifts and hours.'],
      ['Orders', 'Take orders and sell from Duka on a phone.'],
      [
        'Role-based tabs',
        'Each person sees only the modules their role allows.',
      ],
    ],
    who: [
      ['Employees', 'Self-service for pay, leave and shifts.'],
      ['Waiters and sales staff', 'Take orders away from the till.'],
      ['Managers', 'Approve leave and follow up chats on the go.'],
    ],
    faq: [
      [
        'Where do I download it?',
        'Base One App is available for Android and on the web.',
      ],
      [
        'Does each staff member need an account?',
        'Yes. Add staff in your workspace and they sign in with your company code.',
      ],
      [
        'What does a staff member see?',
        'Only the modules your business uses and their role allows.',
      ],
    ],
  },
  {
    key: 'biashara',
    path: '/biashara-ai',
    name: 'Biashara AI',
    standalone: true,
    tag: 'Insights & distribution',
    short:
      'Ask about your business in English or Swahili. Get a daily health score.',
    from: 'Included in Duka Pro',
    seo: {
      title: 'Biashara AI | Business Insights and Health Score',
      description:
        'Biashara AI answers questions about your business from your own numbers, scores your business health every day and gives distributors sell-through insights. Included in Base Duka Pro.',
      keywords:
        'Biashara AI, Base Smart Reja, business insights Kenya, AI for SMEs, business health score, demand forecasting, distribution analytics',
    },
    h1: ['Know how the business is doing ', 'before the accountant does.'],
    lede: 'A daily health score from sales, stock, cash and receivables, and answers to plain questions in English or Swahili.',
    screen: {
      title: 'Business health · 78 / 100',
      kpis: [
        ['Sales', '+12%'],
        ['Margin', '61%'],
        ['Score', '78'],
      ],
      rows: [
        ['Milk and chicken run out by Thursday', 'Reorder', 'warn'],
        ['3 invoices over 30 days', '84,200', 'warn'],
        ['Best seller this week', 'Flat white'],
        ['Cash covers next payroll', 'Yes', 'ok'],
      ],
    },
    problem: {
      title: 'The data exists. Nobody has time to read it.',
      text: 'Reports pile up in the system, but owners decide on instinct because finding the answer takes too long.',
    },
    solution: {
      title: 'Ask a question, get an answer.',
      points: [
        '“Which items should I reorder before the weekend?”',
        'A daily score with what needs attention first',
        'Demand forecasts per item and branch',
        'Answers come from your own numbers',
      ],
    },
    features: [
      [
        'Health score',
        'One number from sales, stock, cash flow and receivables.',
      ],
      ['Ask anything', 'English or Swahili, answered from your data.'],
      ['Forecasts', 'Expected demand per item before you reorder.'],
      ['Alerts', 'Low stock, slow payers and unusual drops.'],
      ['Trust score', 'Your trading history in a form lenders can read.'],
      [
        'Distribution insights',
        'Sell-through and out-of-stocks across the shops that stock your products, shared with each retailer’s consent.',
      ],
    ],
    who: [
      ['Owners', 'Daily priorities without reading reports.'],
      [
        'Distributors and manufacturers',
        'See how your products move in the market, shop by shop.',
      ],
      [
        'Businesses seeking credit',
        'A record of performance lenders understand.',
      ],
    ],
    prices: [
      { n: 'Duka Business', p: '+1,500', note: 'Add-on per month' },
      { n: 'Duka Pro', p: 'Included', note: 'No extra cost' },
      { n: 'Enterprise', p: 'Included', note: 'Custom models' },
      { n: 'Trial', p: '30 days', note: 'Free on every plan' },
    ],
    pricingTab: 'duka',
    faq: [
      ['Which languages does it understand?', 'English and Swahili.'],
      [
        'Is my data shared?',
        'No. Answers are built from your business data only.',
      ],
      [
        'Which plan includes it?',
        'Duka Pro and Enterprise. It is a KES 1,500 add-on on Business.',
      ],
      [
        'What happened to Base Smart Reja?',
        'Smart Reja is now part of Biashara AI. Distribution insights work the same way.',
      ],
    ],
  },
  {
    key: 'custom',
    path: '/base-custom',
    name: 'Custom',
    tag: 'Custom solutions',
    short: 'Integrations and rollouts built around how your business works.',
    from: 'By quote',
    seo: {
      title: 'Base Custom Solutions | Integrations and Enterprise Rollouts',
      description:
        'Custom integrations, APIs and enterprise rollouts on Base for chains, distributors and groups of companies in Kenya.',
      keywords:
        'Base custom solutions, ERP integration Kenya, POS API, enterprise rollout, multi-company accounting',
    },
    h1: ['Built around ', 'how you work.'],
    lede: 'Connect Base to your ERP, delivery partners and e-commerce, or roll it out across a chain with our team.',
    screen: {
      title: 'Rollout · 12 branches',
      kpis: [
        ['Branches live', '9 / 12'],
        ['Staff trained', '146'],
        ['Integrations', '3'],
      ],
      rows: [
        ['ERP sync (orders, stock)', 'Live', 'ok'],
        ['Delivery partner webhooks', 'Live', 'ok'],
        ['Mombasa branches', 'Next week', 'warn'],
        ['Data migration', 'Done', 'ok'],
      ],
    },
    problem: {
      title: 'Off-the-shelf stops where your process starts.',
      text: 'Large operations have existing systems, special pricing rules and many sites. Swapping everything at once is not an option.',
    },
    solution: {
      title: 'Base where it helps, connected to the rest.',
      points: [
        'REST API with webhooks for orders, stock and invoices',
        'Data migration from your current system',
        'Phased rollout by branch, with training',
        'Account manager and SLA',
      ],
    },
    features: [
      [
        'REST API',
        'Products, orders, customers and inventory, documented with OpenAPI.',
      ],
      ['Webhooks', 'Order created, stock low, invoice issued.'],
      ['Several companies', 'Group accounting across companies.'],
      ['Migration', 'Move products, customers and balances.'],
      ['On-site rollout', 'Training per branch and role.'],
      ['Support', 'Account manager, SLA and on-site support.'],
    ],
    who: [
      ['Retail and restaurant chains', 'Many branches, one system.'],
      ['Groups of companies', 'Consolidated books.'],
      ['Platforms', 'Embed Base in your product via the API.'],
    ],
    faq: [
      [
        'How long does a rollout take?',
        'It depends on the number of branches and integrations. We agree a plan per phase.',
      ],
      ['Do you work outside Nairobi?', 'Yes. Travel is added at cost.'],
      ['How is it priced?', 'By quote, based on scope.'],
    ],
  },
];

export const productByKey = (k: string) => PRODUCTS.find((p) => p.key === k)!;
export const displayName = (p: Product) =>
  p.standalone ? p.name : `Base ${p.name}`;

/* ---------------------------------------------------------------- */
/* Pricing                                                           */
/* ---------------------------------------------------------------- */

export type Host = 'cl' | 'op';
export interface DukaPlan {
  n: string;
  op: number;
  cl: number;
  till: number;
  max: number;
  pop?: boolean;
  for: string;
  inc: string[];
}
export const DUKA: Record<'starter' | 'business' | 'pro', DukaPlan> = {
  starter: {
    n: 'Starter',
    op: 2000,
    cl: 2500,
    till: 750,
    max: 1,
    for: 'One shop or café',
    inc: [
      '1 branch',
      '1 till · 3 users',
      'eTIMS +500 / branch',
      'WhatsApp support',
    ],
  },
  business: {
    n: 'Business',
    op: 3000,
    cl: 3500,
    till: 1000,
    max: 5,
    pop: true,
    for: 'Growing shops & restaurants',
    inc: [
      '2 tills · 10 users per branch',
      'Up to 5 branches, each billed',
      'eTIMS included',
      'Phone support, 7 days',
    ],
  },
  pro: {
    n: 'Pro',
    op: 6500,
    cl: 7000,
    till: 1000,
    max: 999,
    for: 'Busy shops with big teams',
    inc: [
      'Unlimited users',
      '3 tills per branch',
      'Each branch billed at this price',
      'Biashara AI included',
      'Priority support',
    ],
  },
};
export type DukaKey = keyof typeof DUKA;

export const SIMPLE = {
  pesa: { free: 0, starter: 1500, business: 2500, pro: 4500 } as Record<
    string,
    number
  >,
  mteja: { starter: 1500, business: 2500, pro: 5000 } as Record<string, number>,
};

export const BANDU = [
  { k: 'free', n: 'Free', min: 1, max: 4, p: 0 },
  { k: 'starter', n: 'Starter', min: 5, max: 10, p: 1300 },
  { k: 'business', n: 'Business', min: 11, max: 25, p: 2200 },
  { k: 'pro', n: 'Pro', min: 26, max: 50, p: 2700 },
  { k: 'pro75', n: 'Pro 75', min: 51, max: 75, p: 3200 },
  { k: 'pro100', n: 'Pro 100', min: 76, max: 100, p: 3600 },
  { k: 'pro150', n: 'Pro 150', min: 101, max: 150, p: 4500 },
  { k: 'pro200', n: 'Pro 200', min: 151, max: 200, p: 5400 },
  { k: 'pro250', n: 'Pro 250', min: 201, max: 250, p: 6300 },
  { k: 'pro300', n: 'Pro 300', min: 251, max: 300, p: 7200 },
];
export const bandu = (k: string) => BANDU.find((b) => b.k === k)!;

/** Dala is priced by the number of units managed, per business. */
export const DALA = [
  { k: 'starter', n: 'Starter', min: 1, max: 50, p: 3000 },
  { k: 'business', n: 'Business', min: 51, max: 150, p: 5500 },
  { k: 'pro', n: 'Pro', min: 151, max: 500, p: 10000 },
];
export const dala = (k: string) => DALA.find((b) => b.k === k)!;
/** Off-plan sales module, an add-on on Dala Business. */
export const DALA_OFFPLAN = 2000;

export interface CardPlan {
  k: string;
  n: string;
  p?: number;
  q?: boolean;
  pop?: boolean;
  for: string;
  inc: string[];
}
export const CARDS: Record<
  string,
  { t: string; per: string; plans?: CardPlan[] }
> = {
  duka: { t: 'Base Duka', per: 'per branch / month' },
  pesa: {
    t: 'Base Pesa',
    per: 'per month',
    plans: [
      {
        k: 'free',
        n: 'Free',
        p: 0,
        for: '1 user',
        inc: ['Invoices & receipts', 'Expenses', 'Customers'],
      },
      {
        k: 'starter',
        n: 'Starter',
        p: 1500,
        for: '2 users',
        inc: ['+ Journals & chart of accounts', 'Suppliers', 'Basic reports'],
      },
      {
        k: 'business',
        n: 'Business',
        p: 2500,
        pop: true,
        for: '5 users',
        inc: [
          '+ Supplier bills & notes',
          'Bank reconciliation',
          'Full reports',
        ],
      },
      {
        k: 'pro',
        n: 'Pro',
        p: 4500,
        for: 'Unlimited users',
        inc: ['+ Asset register', 'Multi-currency', 'Audit trail'],
      },
      {
        k: 'enterprise',
        n: 'Enterprise',
        q: true,
        for: 'Groups of companies',
        inc: ['Several companies', 'Custom integrations'],
      },
    ],
  },
  bandu: {
    t: 'Base Bandu',
    per: 'per month',
    plans: [
      {
        k: 'free',
        n: 'Free',
        p: 0,
        for: '1–4 staff',
        inc: ['Employee records', 'Payroll & statutory deductions', 'Payslips'],
      },
      {
        k: 'starter',
        n: 'Starter',
        p: 1300,
        for: '5–10 staff',
        inc: ['Everything in Free'],
      },
      {
        k: 'business',
        n: 'Business',
        p: 2200,
        pop: true,
        for: '11–25 staff',
        inc: ['+ Attendance', 'Leave & approvals'],
      },
      {
        k: 'pro',
        n: 'Pro',
        p: 2700,
        for: '26–50 staff',
        inc: ['+ Leave calendar', 'Payroll posted to Pesa', 'HR reports'],
      },
      {
        k: 'enterprise',
        n: 'Enterprise',
        q: true,
        for: 'Over 300 staff',
        inc: ['Custom payroll rules', 'Dedicated support'],
      },
    ],
  },
  mteja: {
    t: 'Base Mteja',
    per: 'per month',
    plans: [
      {
        k: 'starter',
        n: 'Starter',
        p: 1500,
        for: '2 agents',
        inc: [
          'WhatsApp inbox, 1 number',
          'Leads & quotes',
          'Activity calendar',
        ],
      },
      {
        k: 'business',
        n: 'Business',
        p: 2500,
        pop: true,
        for: '+3 agents',
        inc: ['+ Campaigns', 'WhatsApp marketplace'],
      },
      {
        k: 'pro',
        n: 'Pro',
        p: 5000,
        for: '+10 agents',
        inc: ['+ Sales targets & budgets', 'CRM reports'],
      },
      {
        k: 'enterprise',
        n: 'Enterprise',
        q: true,
        for: 'Large sales teams',
        inc: ['More agents & numbers', 'Custom integrations'],
      },
    ],
  },
  dala: {
    t: 'Base Dala',
    per: 'per month',
    plans: [
      {
        k: 'starter',
        n: 'Starter',
        p: 3000,
        for: '1–50 units · 3 users',
        inc: [
          'Properties, units, tenants & leases',
          'Rent invoices & payments',
          'Arrears & tenant statements',
          'Maintenance requests',
        ],
      },
      {
        k: 'business',
        n: 'Business',
        p: 5500,
        pop: true,
        for: '51–150 units · 10 users',
        inc: [
          '+ Property documents',
          'Maintenance costs',
          'Full reports & exports',
          `Off-plan sales +${DALA_OFFPLAN.toLocaleString('en-KE')}`,
        ],
      },
      {
        k: 'pro',
        n: 'Pro',
        p: 10000,
        for: '151–500 units · unlimited users',
        inc: [
          '+ Off-plan & plot sales',
          'Payment plans & instalments',
          'Agent commissions',
          'Portfolio dashboard',
        ],
      },
      {
        k: 'enterprise',
        n: 'Enterprise',
        q: true,
        for: 'Over 500 units',
        inc: ['Several companies or developers', 'Custom integrations'],
      },
    ],
  },
};

export const SETUP: Record<string, { n: string; fee: number }> = {
  none: { n: 'Self-setup', fee: 0 },
  starter: { n: 'Starter, remote', fee: 5000 },
  business: { n: 'Business, on-site', fee: 15000 },
  pro: { n: 'Pro project', fee: 35000 },
};

export interface EstimateInput {
  duka: string;
  host: Host;
  br: number;
  till: number;
  pesa: string;
  mteja: string;
  ag: number;
  bandu: string;
  dala?: string;
  offplan?: boolean;
  setup: number;
  y: boolean;
  etims?: boolean;
}

export function estimate(o: EstimateInput) {
  const lines: [string, number][] = [];
  let m = 0;
  let note = '';
  if (o.duka) {
    const d = DUKA[o.duka as DukaKey];
    let br = o.br;
    if (br > d.max) {
      br = d.max;
      note = `${d.n} covers up to ${d.max} branch${d.max > 1 ? 'es' : ''}.`;
    }
    const v = d[o.host] * br;
    lines.push([`Duka ${d.n} × ${br} branch${br > 1 ? 'es' : ''}`, v]);
    m += v;
    if (o.till) {
      const t = o.till * br * d.till;
      lines.push([`Extra tills × ${o.till * br}`, t]);
      m += t;
    }
    if (o.etims && o.duka === 'starter') {
      lines.push([`eTIMS × ${br}`, 500 * br]);
      m += 500 * br;
    }
  }
  if (o.pesa) {
    const v = SIMPLE.pesa[o.pesa];
    lines.push([`Pesa ${cap(o.pesa)}`, v]);
    m += v;
  }
  if (o.mteja) {
    const v = SIMPLE.mteja[o.mteja];
    lines.push([`Mteja ${cap(o.mteja)}`, v]);
    m += v;
    if (o.ag) {
      lines.push([`Extra agents × ${o.ag}`, o.ag * 500]);
      m += o.ag * 500;
    }
  }
  if (o.bandu) {
    const b = bandu(o.bandu);
    lines.push([`Bandu ${b.n}`, b.p]);
    m += b.p;
  }
  if (o.dala) {
    const d = dala(o.dala);
    lines.push([`Dala ${d.n} · up to ${d.max} units`, d.p]);
    m += d.p;
    if (o.offplan && o.dala === 'business') {
      lines.push(['Off-plan sales module', DALA_OFFPLAN]);
      m += DALA_OFFPLAN;
    }
  }
  let setup = o.setup;
  if (setup === 35000 && o.duka)
    setup += 10000 * (Math.min(o.br, DUKA[o.duka as DukaKey].max) - 1);
  const setupFree = o.y && (setup === 5000 || setup === 15000);
  return { lines, m, note, setup, setupFree, period: o.y ? m * 12 * 0.9 : m };
}

/**
 * Business types offered at sign-up. The admin API links each to a
 * BusinessType record with the same name; unmatched names are kept on the
 * sign-up for an admin to link before activation. "Other" asks the visitor
 * to describe the business, and that description is sent as the type.
 */
export const BUSINESS_TYPES = [
  'Retail',
  'Restaurant',
  'Hotel',
  'Clinic & Pharmacy',
  'Spa & Salon',
  'Wholesale',
  'Property',
  'Other',
];
