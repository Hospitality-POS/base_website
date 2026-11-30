/**
 * Industry pages: /industries/{slug}. Each explains how Base products fit a
 * trade, with a sample screen, a typical day, features and the products used.
 */
import type { Kpi, Row } from './site';

export interface Industry {
  slug: string;
  name: string;
  type: string; // business type sent at sign-up
  short: string;
  seo: { title: string; description: string };
  h1: [string, string];
  lede: string;
  screen: { title: string; kpis: Kpi[]; rows: Row[] };
  pains: [string, string][];
  day: [string, string, string][]; // [time, title, text]
  features: [string, string][];
  products: string[]; // product keys
  faq: [string, string][];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'retail',
    name: 'Retail',
    type: 'Retail',
    short: 'Shops, supermarkets, cosmetics, hardware and phone repair.',
    seo: {
      title: 'POS for Retail Shops in Kenya | Base',
      description:
        'Barcode tills, stock across branches, low-stock alerts and KRA eTIMS receipts for Kenyan shops and supermarkets.',
    },
    h1: ['Count stock once. ', 'Sell it everywhere.'],
    lede: 'From one kiosk to a chain of shops. Scan, sell, print and reorder, with every branch on the same stock count.',
    screen: {
      title: 'Stock · Yaya Centre branch',
      kpis: [
        ['Items', '1,284'],
        ['Stock value', '2.6M'],
        ['Low stock', '14'],
      ],
      rows: [
        ['Moisturiser 200ml', '6 left', 'warn'],
        ['Transfer from Westlands', 'Received', 'ok'],
        ['Supplier order #PO-221', 'Sent'],
        ['Shrinkage this month', '0.4%', 'ok'],
      ],
    },
    pains: [
      [
        'Stock goes missing',
        'Paper counts and memory miss items that walk out or expire.',
      ],
      [
        'Branches drift apart',
        'Each shop has its own numbers, and transfers are not recorded.',
      ],
      [
        'Reordering by guesswork',
        'Fast movers run out while slow stock ties up cash.',
      ],
    ],
    day: [
      [
        '8:00',
        'Open the till',
        'Cashier signs in with a PIN. The float is recorded.',
      ],
      [
        '10:30',
        'Stock arrives',
        'Receive the supplier delivery against its purchase order.',
      ],
      [
        '13:00',
        'Busy hour',
        'Scan, apply a discount and print an eTIMS receipt in seconds.',
      ],
      [
        '16:00',
        'Move stock',
        'Send 20 units to the branch that is running low.',
      ],
      [
        '19:00',
        'Close the day',
        'Totals by cashier and tender, ready for the books in Pesa.',
      ],
    ],
    features: [
      [
        'Barcode tills',
        'Scan, price check, discounts and returns against the original receipt.',
      ],
      ['Branch transfers', 'Move stock between shops with a delivery note.'],
      ['Low-stock alerts', 'Reorder points per item and per branch.'],
      [
        'Purchase orders',
        'Order from suppliers and receive against the order.',
      ],
      [
        'Stock takes',
        'Count, compare and adjust with a reason for each change.',
      ],
      ['Web store', 'Sell online from the same stock count.'],
    ],
    products: ['duka', 'pesa', 'bandu', 'biashara'],
    faq: [
      [
        'Do I need a barcode scanner?',
        'No, but it speeds up the till. Most USB scanners work out of the box.',
      ],
      [
        'Can I run several shops?',
        'Yes. Duka is priced per branch. Business runs up to 5 branches. Pro adds unlimited users, and each branch is billed at the plan price.',
      ],
      [
        'Can I import my products?',
        'Yes, from Excel or CSV. Setup packages include the import for you.',
      ],
    ],
  },
  {
    slug: 'restaurants',
    name: 'Restaurants',
    type: 'Restaurant',
    short: 'Restaurants, cafés, bars and quick-service kitchens.',
    seo: {
      title: 'Restaurant POS in Kenya with Kitchen Printing | Base',
      description:
        'Table plan, waiter ordering on a phone, kitchen and bar printing, recipes and eTIMS receipts for Kenyan restaurants, cafés and bars.',
    },
    h1: ['Table to kitchen ticket ', 'in one tap.'],
    lede: 'Waiters order on a phone, tickets print at the right station, and the bill splits however the table wants.',
    screen: {
      title: 'Floor · Lunch service',
      kpis: [
        ['Open tables', '11'],
        ['Covers', '46'],
        ['Avg. ticket', '1,240'],
      ],
      rows: [
        ['Table 7 · Wanjiru', 'Mains out', 'ok'],
        ['Table 3 · waiting 18 min', 'Chase', 'warn'],
        ['Kitchen printer', 'Online', 'ok'],
        ['Bar printer', 'Online', 'ok'],
      ],
    },
    pains: [
      [
        'Lost and late orders',
        'Handwritten tickets go missing between the floor and the kitchen.',
      ],
      [
        'Food cost leaks',
        'Nobody knows what each dish really costs or where stock went.',
      ],
      [
        'Messy shift handover',
        'Waiter totals never match what is in the drawer.',
      ],
    ],
    day: [
      ['7:00', 'Prep', 'Kitchen checks stock levels for today’s menu.'],
      [
        '12:30',
        'Lunch rush',
        'Orders go from the waiter’s phone straight to the kitchen and bar printers.',
      ],
      ['14:00', 'Split the bill', 'Split by item, by person or by amount.'],
      ['17:00', 'Shift change', 'Each waiter closes with totals by tender.'],
      [
        '23:00',
        'Close',
        'Stock drops by ingredient as dishes sold. Sales post to Pesa.',
      ],
    ],
    features: [
      ['Table plan', 'Zones, table status and transfers between waiters.'],
      [
        'Kitchen routing',
        'Food to the kitchen, drinks to the bar, receipts to the counter.',
      ],
      ['Recipes and costing', 'Stock drops by ingredient as dishes sell.'],
      ['Split bills', 'By item, by person or by amount.'],
      ['Shift close', 'Cash, card and bank totals per waiter.'],
      ['Works offline', 'Orders keep printing when the internet drops.'],
    ],
    products: ['duka', 'bandu', 'pesa', 'one'],
    faq: [
      [
        'Can waiters order on their phones?',
        'Yes, through Base One App on Android or in the browser.',
      ],
      [
        'How many printers can I connect?',
        'As many as you need. The print agent routes each category to its station.',
      ],
      [
        'Does it track ingredients?',
        'Yes. Set a recipe per dish and stock is deducted as you sell.',
      ],
    ],
  },
  {
    slug: 'hotels',
    name: 'Hotels',
    type: 'Hotel',
    short: 'Boutique hotels, lodges and serviced apartments.',
    seo: {
      title: 'Hotel Management and POS in Kenya | Base',
      description:
        'Rooms, restaurant and bar on one guest bill. Room board, post to room, folio billing and night audit for Kenyan hotels and lodges.',
    },
    h1: ['Room, restaurant and bar ', 'on one bill.'],
    lede: 'Check guests in, post meals and drinks to their room, and settle everything at checkout in a single invoice.',
    screen: {
      title: 'Room board · Tonight',
      kpis: [
        ['Occupancy', '82%'],
        ['Arrivals', '9'],
        ['Departures', '6'],
      ],
      rows: [
        ['Room 204 · checked in', 'Occupied', 'ok'],
        ['Room 112 · housekeeping', 'Cleaning', 'warn'],
        ['Bar charge → Room 204', '1,850'],
        ['Night audit', 'Ready'],
      ],
    },
    pains: [
      [
        'Charges that never reach the bill',
        'Bar and restaurant tabs get lost before checkout.',
      ],
      [
        'Rooms out of sync',
        'Front desk and housekeeping work from different lists.',
      ],
      [
        'Late nights reconciling',
        'Revenue from rooms, food and events lives in separate books.',
      ],
    ],
    day: [
      ['7:00', 'Breakfast', 'Meals post to each room automatically.'],
      [
        '11:00',
        'Checkouts',
        'One folio with room, food and bar, printed as an eTIMS invoice.',
      ],
      [
        '13:00',
        'Housekeeping',
        'Rooms marked clean show as ready at the front desk.',
      ],
      ['15:00', 'Arrivals', 'Check in and assign rooms from the board.'],
      ['23:30', 'Night audit', 'Daily revenue posted to the ledger.'],
    ],
    features: [
      ['Room board', 'Availability, check-in and housekeeping status.'],
      ['Post to room', 'Restaurant and bar charges follow the guest.'],
      ['Folio billing', 'One invoice per stay, with every charge listed.'],
      ['Events', 'Conference and banqueting quotes.'],
      ['Night audit', 'Daily revenue posted to Pesa.'],
      ['Staff rotas', 'Shifts and attendance in Bandu.'],
    ],
    products: ['duka', 'pesa', 'bandu', 'one'],
    faq: [
      [
        'Does it handle restaurant and bar too?',
        'Yes. Outlets run on Duka and charges post to the guest’s room.',
      ],
      [
        'Can I run conferences?',
        'Yes. Create quotes for events and bill them on one invoice.',
      ],
      [
        'Is there a channel manager?',
        'Talk to us about connecting booking channels through the API.',
      ],
    ],
  },
  {
    slug: 'clinics',
    name: 'Clinics & pharmacies',
    type: 'Clinic & Pharmacy',
    short: 'Outpatient clinics, labs and community pharmacies.',
    seo: {
      title: 'Clinic and Pharmacy Software in Kenya | Base',
      description:
        'Patient records, lab orders, batch and expiry tracking, insurance claims and eTIMS receipts for Kenyan clinics and pharmacies.',
    },
    h1: ['Patients, lab and dispensing ', 'in one record.'],
    lede: 'Register patients, order lab tests, dispense from tracked batches and track insurance claims without switching systems.',
    screen: {
      title: 'Today · Outpatient',
      kpis: [
        ['Patients', '38'],
        ['Lab orders', '12'],
        ['Claims due', '7'],
      ],
      rows: [
        ['Amoxicillin 500mg · batch A21', 'Exp. Feb', 'warn'],
        ['Lab: FBC for J. Otieno', 'Result in', 'ok'],
        ['Claim #NHF-0921', 'Submitted'],
        ['Pharmacy stock check', 'Done', 'ok'],
      ],
    },
    pains: [
      [
        'Expired stock on the shelf',
        'Batches and expiry dates are tracked on paper, if at all.',
      ],
      [
        'Records in folders',
        'Patient history is hard to find when the patient is in front of you.',
      ],
      [
        'Claims that slip',
        'Insurance claims go unsubmitted or unpaid without anyone noticing.',
      ],
    ],
    day: [
      [
        '8:00',
        'Registration',
        'New and returning patients registered at reception.',
      ],
      [
        '9:30',
        'Consultation',
        'Notes and lab orders added to the patient record.',
      ],
      ['11:00', 'Lab', 'Results captured and printed.'],
      ['12:00', 'Dispensing', 'Oldest batch first, with expiry checked.'],
      ['17:00', 'Close', 'Takings by department and claims outstanding.'],
    ],
    features: [
      ['Hospital mode', 'Switch Duka to Hospital mode in shop settings.'],
      ['Patient records', 'History, allergies and visit notes.'],
      ['Lab orders', 'Request, capture and print results.'],
      ['Batch tracking', 'Expiry dates and first-expiry-first-out dispensing.'],
      ['Insurance claims', 'Track claims by scheme and status.'],
      ['Reports', 'Daily takings by department.'],
    ],
    products: ['duka', 'pesa', 'bandu'],
    faq: [
      [
        'Is this a separate product?',
        'No. It is Base Duka in Hospital mode, so pricing follows the Duka plans.',
      ],
      [
        'Does it track expiry dates?',
        'Yes, by batch, with alerts before stock expires.',
      ],
      [
        'Can I manage insurance claims?',
        'Yes. Record claims by scheme and follow their status.',
      ],
    ],
  },
  {
    slug: 'wholesale',
    name: 'Wholesale',
    type: 'Wholesale',
    short: 'Distributors, wholesalers and manufacturers.',
    seo: {
      title: 'Wholesale and Distribution Software in Kenya | Base',
      description:
        'Price tiers, pro-forma invoices, credit limits, purchasing and an API for your ERP for Kenyan wholesalers and distributors.',
    },
    h1: ['Price tiers, bulk orders ', 'and credit customers.'],
    lede: 'Handle trade pricing, pro-forma invoices and customer credit limits, and connect to your ERP through the API.',
    screen: {
      title: 'Customers · Credit control',
      kpis: [
        ['Debtors', '1.9M'],
        ['Over 30 days', '412K'],
        ['Orders today', '27'],
      ],
      rows: [
        ['Mama Njeri Shop · limit 150K', '92% used', 'warn'],
        ['Pro-forma #PF-118', 'Approved', 'ok'],
        ['Delivery note #DN-560', 'Dispatched'],
        ['Statements sent', '64', 'ok'],
      ],
    },
    pains: [
      [
        'One price list for everyone',
        'Retail, wholesale and key accounts need different prices.',
      ],
      [
        'Credit out of control',
        'Customers buy past their limit and debts age quietly.',
      ],
      [
        'Paperwork chains',
        'Quote, pro-forma, delivery note and invoice typed again at each step.',
      ],
    ],
    day: [
      [
        '7:30',
        'Orders in',
        'Orders from sales reps and Mteja chats land in one list.',
      ],
      [
        '9:00',
        'Credit check',
        'See each customer’s balance against their limit.',
      ],
      ['11:00', 'Dispatch', 'Delivery notes printed from the approved order.'],
      ['15:00', 'Invoice', 'Tax invoice issued through eTIMS.'],
      [
        '17:30',
        'Statements',
        'Ageing report and statements for overdue accounts.',
      ],
    ],
    features: [
      ['Price tiers', 'Retail, wholesale and per-customer pricing.'],
      [
        'Quote to invoice',
        'Pro-forma, delivery note and tax invoice from one order.',
      ],
      ['Credit control', 'Limits, statements and ageing.'],
      ['Purchasing', 'Purchase orders and goods received.'],
      ['Sales reps', 'Targets and leads in Mteja.'],
      ['API and ERP sync', 'Connect existing systems.'],
    ],
    products: ['duka', 'pesa', 'mteja', 'biashara'],
    faq: [
      [
        'Can each customer have their own prices?',
        'Yes, with price tiers and customer-specific prices.',
      ],
      [
        'Can I set credit limits?',
        'Yes. Set a limit per customer and see who is close to or over it.',
      ],
      [
        'Do you connect to our ERP?',
        'Yes, through the REST API. See Custom solutions.',
      ],
    ],
  },
];

export const industryBySlug = (s: string) =>
  INDUSTRIES.find((i) => i.slug === s);
