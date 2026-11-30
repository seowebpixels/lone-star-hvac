export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Cooling' | 'Heating' | 'Air Quality & Efficiency' | 'Commercial & Plans';
  tagline: string;
  summary: string;
  startingPrice: string;
  warranty: string;
  responseTime: string;
  symptoms: string[];
  included: string[];
  faqs: { q: string; a: string }[];
}

export const COMPANY = {
  name: 'Lone Star Climate Control',
  shortName: 'Lone Star HVAC',
  phone: '(214) 555-0194',
  phoneHref: 'tel:+12145550194',
  email: 'dispatch@lonestarclimatecontrol.com',
  license: 'TDLR #TACLA0094812C',
  address: '4820 Lyndon B Johnson Fwy, Suite 310, Dallas, TX 75244',
  founded: '2009',
  rating: '4.9',
  reviewCount: '542',
  cities: [
    { name: 'Dallas', zip: '75201–75254', hub: 'Main Dispatch HQ', driveTime: '25–40 min' },
    { name: 'Plano', zip: '75023–75093', hub: 'North Collin County Unit', driveTime: '20–35 min' },
    { name: 'Frisco', zip: '75033–75036', hub: 'North Tollway Unit', driveTime: '25–40 min' },
    { name: 'Fort Worth', zip: '76102–76137', hub: 'Tarrant West Hub', driveTime: '30–45 min' },
    { name: 'McKinney', zip: '75069–75072', hub: 'Hwy 75 North Unit', driveTime: '30–45 min' },
    { name: 'Arlington', zip: '76001–76018', hub: 'Mid-Cities Unit', driveTime: '25–40 min' },
    { name: 'Southlake', zip: '76092', hub: 'Northeast Tarrant Unit', driveTime: '25–35 min' },
    { name: 'Irving & Las Colinas', zip: '75038–75063', hub: 'Central DFW Unit', driveTime: '15–30 min' },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    slug: 'ac-repair',
    title: '24/7 Air Conditioning Repair',
    shortTitle: 'AC Repair',
    category: 'Cooling',
    tagline: 'Same-Day DFW Cooling Restoration With Upfront Flat-Rate Pricing',
    summary: 'When North Texas hits 104°F, a broken AC is an emergency. Our NATE-certified trucks carry 400+ OEM parts to fix capacitors, contactors, refrigerant leaks, and blower motors on the first visit.',
    startingPrice: '$89 Diagnostic (Waived w/ Repair)',
    warranty: '2-Year Parts & Labor Repair Warranty',
    responseTime: 'Under 90 Minutes Across DFW',
    symptoms: [
      'AC running continuously but blowing warm or humid air',
      'Outdoor condenser unit buzzing, clicking, or failing to kick on',
      'Ice buildup on copper refrigerant lines or indoor evaporator coil',
      'Water pooling around the indoor air handler or overflowing drain pan',
      'Sudden spike in Oncor/TXU electric bills without thermostat changes',
      'Breaker tripping every time the compressor attempts to start',
    ],
    included: [
      'Full 21-point digital static pressure & superheat/subcooling diagnostic',
      'Written flat-rate repair quote before a single wrench turns',
      'OEM Carrier, Trane, Lennox, Goodman & Rheem replacement components',
      'Condensate drain line flush and safety float switch verification',
      'Post-repair delta-T temperature split verification (18°F–22°F target)',
    ],
    faqs: [
      { q: 'Do you charge extra for nights, weekends, or holidays?', a: 'Never. Our flat-rate diagnostic and repair book stays identical 24/7/365 across the Dallas–Fort Worth metroplex.' },
      { q: 'How fast can a technician reach my home?', a: 'With GPS-dispatched trucks stationed in Dallas, Plano, Irving, and Fort Worth, our average emergency arrival time is 68 minutes.' },
    ],
  },
  {
    slug: 'ac-installation',
    title: 'High-Efficiency AC Installation & Replacement',
    shortTitle: 'AC Installation',
    category: 'Cooling',
    tagline: 'Precision Manual J Engineered Systems Built for Extreme Texas Summers',
    summary: 'Never let a contractor guess your system tonnage. We perform room-by-room ACCA Manual J heat-load calculations and install variable-speed SEER2 systems that slash summer cooling bills by up to 42%.',
    startingPrice: '$119/mo w/ Approved Financing',
    warranty: '10-Year Parts + 10-Year Labor Warranty',
    responseTime: 'Next-Day White-Glove Installation',
    symptoms: [
      'System is 12–15+ years old and still runs on phased-out R-22 refrigerant',
      'Upstairs bedrooms stay 6°F–10°F warmer than the downstairs living area',
      'Repair estimate exceeds 35% of the cost of a brand-new high-SEER2 system',
      'Indoor humidity stays above 58% even when the AC runs all afternoon',
      'Frequent compressor or evaporator coil failures every summer',
    ],
    included: [
      'ACCA Manual J load calculation & Manual D ductwork airflow audit',
      'Full removal and EPA-certified recycling of your old condenser & air handler',
      'New hurricane-rated composite condenser pad, whip, and fused disconnect',
      'Nitrogen-purged silver-brazed copper refrigerant lines & triple evacuation below 300 microns',
      'Smart Wi-Fi thermostat setup (Ecobee or Honeywell T10 Pro) + city permit handling',
    ],
    faqs: [
      { q: 'What SEER2 rating is best for Dallas–Fort Worth homes?', a: 'For Texas cooling seasons exceeding 2,600 runtime hours per year, a 16.5 to 19 SEER2 two-stage or variable-speed inverter system delivers the fastest ROI and superior humidity removal.' },
      { q: 'Can you install my new AC the very next day?', a: 'Yes. We stock full lines of 2-ton through 5-ton Carrier and Trane systems in our Dallas warehouse for next-day installation.' },
    ],
  },
  {
    slug: 'heating-furnace',
    title: 'Heating, Gas Furnace & Heat Pump Services',
    shortTitle: 'Heating & Furnace',
    category: 'Heating',
    tagline: 'Safe, Rapid Heating Repair & Cold-Snap Ready Heat Pump Installations',
    summary: 'North Texas cold fronts drop temperatures 40 degrees in hours. We repair and install high-AFUE gas furnaces and dual-fuel heat pumps with strict digital carbon monoxide safety testing.',
    startingPrice: '$89 Heating Diagnostic',
    warranty: 'Lifetime Heat Exchanger Warranty on New Installs',
    responseTime: 'Same-Day DFW Dispatch',
    symptoms: [
      'Furnace ignitor glowing or clicking repeatedly without lighting burners',
      'Yellow or flickering burner flame instead of a crisp steady blue flame',
      'Cold air blowing from vents when heat is engaged',
      'Burning dust smell that persists longer than 30 minutes or metallic odor',
      'Heat pump stuck in defrost mode or auxiliary heat running constantly',
    ],
    included: [
      'Borescope camera inspection of heat exchanger for hairline cracks',
      'Digital combustion analyzer & ambient carbon monoxide (CO) safety sweep',
      'Flame sensor cleaning/replacement, ignitor ohm check & gas valve pressure calibration',
      'Blower wheel inspection and static pressure balancing',
      'Full thermostat staging and emergency heat strip verification',
    ],
    faqs: [
      { q: 'Should I choose a gas furnace or a heat pump in Texas?', a: 'If your home has natural gas, a dual-fuel hybrid system (heat pump + 96% AFUE gas furnace) gives you ultra-cheap mild-weather heating plus instant high-output heat during hard Texas freezes.' },
      { q: 'Is a cracked heat exchanger dangerous?', a: 'Yes—it can leak carbon monoxide into your living space. Every heating visit includes a digital CO test and camera inspection.' },
    ],
  },
  {
    slug: 'emergency-hvac',
    title: '24/7 Emergency HVAC Dispatch',
    shortTitle: '24/7 Emergency',
    category: 'Cooling',
    tagline: 'Live Human Dispatchers & GPS-Tracked Trucks Rolling 24 Hours a Day',
    summary: 'No answering machines and no waiting until Monday morning. Whether your AC fails at 11 PM on a Saturday in July or your furnace quits during a February ice storm, our on-call master techs respond fast.',
    startingPrice: '$89 Flat Dispatch — Zero Overtime Surcharge',
    warranty: '2-Year Emergency Repair Guarantee',
    responseTime: '60–90 Minute Priority Arrival',
    symptoms: [
      'Complete cooling loss with infants, elderly family members, or pets at home',
      'Active water leak from ceiling attic pan threatening drywall',
      'Electrical burning smell or tripped main breaker at the air handler',
      'Furnace failure when outdoor temperatures drop below 40°F',
      'Carbon monoxide detector alarm sounding near mechanical closet',
    ],
    included: [
      'Live DFW dispatcher answering within 3 rings 24/7/365',
      'SMS text alert with your technician’s photo, bio, TDLR badge & live GPS map',
      'Fully stocked mobile warehouse vans to finish 93% of repairs on trip one',
      'Temporary portable cooling units available if a specialty OEM compressor must be ordered',
    ],
    faqs: [
      { q: 'Do you really charge zero overtime fees after hours?', a: 'Yes. You pay the exact same transparent flat-rate price at 2:00 AM on a Sunday as you would at 10:00 AM on a Tuesday.' },
      { q: 'What should I do while waiting for the emergency tech?', a: 'Turn your thermostat system switch to OFF to prevent compressor burnout or coil freeze, and check your breaker panel once without forcing a tripped breaker.' },
    ],
  },
  {
    slug: 'maintenance-plan',
    title: 'Comfort Shield Preventative Maintenance Plan',
    shortTitle: 'Maintenance Club',
    category: 'Commercial & Plans',
    tagline: 'Two Precision Seasonal Tune-Ups Per Year + Priority Front-of-Line Status',
    summary: 'Over 80% of costly compressor and heat exchanger failures stem from neglected maintenance. Our Comfort Shield Club keeps your manufacturer warranty valid, cuts energy use, and puts you first in line.',
    startingPrice: '$19/mo (or $219/yr per system)',
    warranty: '100% No-Breakdown Seasonal Guarantee',
    responseTime: 'Guaranteed Same-Day Priority Dispatch',
    symptoms: [
      'Manufacturer requires documented annual service to keep 10-year parts warranty valid',
      'Outdoor condenser coils clogged with Texas cottonwood, pollen, and grass clippings',
      'Rising monthly utility bills and sluggish cooling recovery on hot afternoons',
      'Want predictable preventative care without surprise service fees',
    ],
    included: [
      'Spring 28-Point Cooling Precision Tune-Up & Chemical Condenser Coil Wash',
      'Fall 24-Point Heating & Carbon Monoxide Safety Tune-Up',
      '15% Discount on all repairs, IAQ upgrades & diagnostic fees',
      '$0 Dispatch Fees on any emergency service call 24/7',
      '$100/year Loyalty Credit banked toward future system replacement (up to $1,000)',
    ],
    faqs: [
      { q: 'What is the No-Breakdown Guarantee?', a: 'If your system breaks down during the season after we perform your Comfort Shield tune-up, we waive the diagnostic fee completely and credit your membership toward the repair.' },
      { q: 'Can I cover multiple systems in a two-story home?', a: 'Yes—each additional system receives a 20% multi-system membership discount.' },
    ],
  },
  {
    slug: 'indoor-air-quality',
    title: 'Indoor Air Quality, Dehumidification & Ductwork',
    shortTitle: 'Indoor Air Quality',
    category: 'Air Quality & Efficiency',
    tagline: 'Breathe Hospital-Grade Air & Eliminate Sticky Texas Indoor Humidity',
    summary: 'Tightly sealed Texas homes trap allergens, mold spores, VOCs, and excess humidity. We engineer whole-home dehumidifiers, hospital-grade media filtration, UV-C lights, and Aeroseal duct sealing.',
    startingPrice: '$349 IAQ Upgrades | $495 Duct Diagnostics',
    warranty: '5-Year Equipment & 10-Year Ductwork Seal Warranty',
    responseTime: 'Same-Week Custom Installation',
    symptoms: [
      'House feels clammy or cold-and-sticky even at 70°F (humidity above 55%)',
      'Family members suffering from cedar fever, ragweed, dust, or pet allergies indoors',
      'Musty odors coming from supply vents when the blower turns on',
      'Excessive dust accumulating on furniture within 48 hours of cleaning',
      'Leaky attic ductwork losing 25%–35% of your cooled air into a 140°F Texas attic',
    ],
    included: [
      'Laser particle counter & room-by-room hygrometer humidity audit',
      'AprilAire whole-home dehumidifier integration independent of AC runtime',
      'Aprilaire MERV 16 / HEPA media cabinet & Reme Halo LED UV-C air purifier install',
      'Attic ductwork pressure testing, mastic sealing & R-8 insulated duct replacement',
    ],
    faqs: [
      { q: 'Why do I need a whole-home dehumidifier in Dallas?', a: 'During mild spring and fall days, your AC doesn’t run long enough to pull moisture out of the air. A dedicated dehumidifier maintains 45%–48% relative humidity year-round.' },
      { q: 'How much energy do leaky attic ducts waste?', a: 'In DFW attics that reach 135°F+, unsealed ducts routinely waste $450–$800 per summer in lost cooling capacity.' },
    ],
  },
  {
    slug: 'ductless-mini-splits',
    title: 'Ductless Mini-Split & Garage/Sunroom Cooling',
    shortTitle: 'Ductless Mini-Splits',
    category: 'Cooling',
    tagline: 'Whisper-Quiet Zoned Comfort for Garages, Additions, Bonus Rooms & ADUs',
    summary: 'Turn a 115°F Texas garage into a comfortable workshop, home gym, or office—or fix a hot bonus room above the garage—without tearing into existing ductwork.',
    startingPrice: '$3,450 Installed (or $64/mo)',
    warranty: '12-Year Mitsubishi Diamond Contractor Warranty',
    responseTime: '1-Day Clean Installation',
    symptoms: [
      'Garage workshop, home gym, or sunroom unusable from May through October',
      'Bonus room over the garage never cools down with the main house thermostat',
      'Historic Dallas home or pier-and-beam structure lacking attic duct space',
      'Want independent room-by-room temperature control without cooling empty rooms',
    ],
    included: [
      'Mitsubishi Electric or Daikin inverter heat pump wall/ceiling cassette system',
      'Exterior color-matched line-set hide cover for clean architectural curb appeal',
      'Dedicated electrical disconnect circuit & condensate pump/drain routing',
      'Whisper-quiet 19 dBA indoor operation + smartphone app control',
    ],
    faqs: [
      { q: 'Can a mini-split cool an uninsulated 2-car garage in Texas?', a: 'Yes. A properly sized 18,000 to 24,000 BTU high-SEER2 inverter mini-split will drop a 2-car Texas garage to 72°F even in August, especially when paired with insulated garage door panels.' },
      { q: 'Does a mini-split also heat in winter?', a: 'Every ductless system we install is a Hyper-Heat inverter heat pump capable of heating efficiently down to -5°F.' },
    ],
  },
  {
    slug: 'commercial-hvac',
    title: 'Light Commercial HVAC & Rooftop Units (RTUs)',
    shortTitle: 'Commercial HVAC',
    category: 'Commercial & Plans',
    tagline: 'Zero-Downtime Climate Control for DFW Offices, Retail, Restaurants & Warehouses',
    summary: 'A down AC unit in a restaurant, medical clinic, or retail storefront costs thousands per hour. We service, crane-replace, and maintain commercial rooftop package units up to 25 tons.',
    startingPrice: 'Custom Quarterly Preventative Agreements',
    warranty: '5-Year Commercial Compressor & Parts Coverage',
    responseTime: '2-Hour Commercial SLA Response',
    symptoms: [
      'Commercial rooftop unit (RTU) economizer stuck or compressor tripped',
      'Server room or IT closet overheating and risking hardware shutdown',
      'Restaurant dining room or kitchen makeup air imbalance',
      'Need turnkey tenant finish-out ductwork and zoning for a new DFW lease space',
    ],
    included: [
      '2-hour priority commercial SLA dispatch across Dallas, Irving, Plano & Fort Worth',
      'Full crane lift coordination, curb adapters & weekend off-hours RTU changeouts',
      'Quarterly belt, pulley, economizer, filter bank & amp-draw preventative maintenance',
      'Dedicated commercial account manager with digital asset tagging & repair history',
    ],
    faqs: [
      { q: 'Can you replace our rooftop unit on a Sunday so we don’t close business?', a: 'Yes. We schedule crane lifts and RTU changeouts early Saturday or Sunday mornings so your doors open Monday morning with full cooling.' },
      { q: 'Do you service server room dedicated cooling units?', a: 'We maintain and install dedicated Liebert/Mitsubishi precision cooling systems for DFW medical offices and server rooms.' },
    ],
  },
];

export const TEAM = [
  {
    name: 'Garrett Vance, P.E.',
    role: 'Founder & Master HVAC License Holder',
    credentials: 'TDLR Master Class A #TACLA0094812C • NATE Senior Certified',
    experience: '22 Years in North Texas HVAC Engineering',
    bio: 'Garrett founded Lone Star Climate Control in Dallas after seeing too many homeowners sold oversized, poorly ducted systems. He oversees every Manual J load design and technician training lab.',
  },
  {
    name: 'Marcus Delgado',
    role: 'Director of Field Operations & Diagnostics',
    credentials: 'NATE Certified (AC, Heat Pumps, Gas Heating) • EPA Universal',
    experience: '16 Years Field Experience',
    bio: 'Marcus leads our 18-truck DFW dispatch fleet and specializes in complex variable-speed inverter diagnostics and airflow static pressure correction.',
  },
  {
    name: 'Elena Rostova',
    role: 'Lead Comfort & Indoor Air Quality Advisor',
    credentials: 'BPI Building Analyst • NCI Certified Airflow Specialist',
    experience: '12 Years Residential Energy Auditing',
    bio: 'Elena conducts home comfort consultations across Plano, Frisco, and Southlake, helping families eliminate hot upstairs bedrooms, high humidity, and wasted utility spend.',
  },
  {
    name: 'Darnell Brooks',
    role: 'Commercial & Installation Superintendent',
    credentials: 'OSHA-30 • Mitsubishi Diamond Master Installer',
    experience: '18 Years Commercial & Custom Residential',
    bio: 'Darnell manages white-glove residential installations and weekend commercial rooftop crane replacements, enforcing our 42-point quality checklist on every job.',
  },
];

export const REVIEWS = [
  {
    name: 'Brandon & Kelsey Mercer',
    city: 'Frisco, TX',
    service: '5-Ton Variable Speed AC Replacement',
    rating: 5,
    quote: 'Our upstairs used to hit 79 degrees every afternoon in August. Elena ran a real Manual J load calc, fixed two crushed attic ducts, and installed a 18 SEER2 Carrier system. Our electric bill dropped $145/mo and the whole house stays 70°F effortlessly.',
  },
  {
    name: 'Dr. Priya Nair',
    city: 'Plano, TX',
    service: '24/7 Emergency AC Repair',
    rating: 5,
    quote: 'Our AC died at 9:30 PM on a Saturday with our newborn at home. A real person answered the phone, Marcus arrived in 55 minutes, replaced a failed dual-run capacitor and contactor on the spot, and didn’t charge a penny in overtime fees.',
  },
  {
    name: 'Greg Holloway',
    city: 'Fort Worth, TX',
    service: 'Dual-Fuel Furnace & Heat Pump',
    rating: 5,
    quote: 'Three other companies told us we needed $14,000 of work without even looking in the attic. Lone Star showed us actual borescope photos of our heat exchanger, walked us through three transparent tiers, and finished the install in one clean day.',
  },
  {
    name: 'Cynthia Alvarez',
    city: 'Dallas (Lake Highlands), TX',
    service: 'Whole-Home Dehumidifier & Duct Sealing',
    rating: 5,
    quote: 'Our older pier-and-beam home always felt damp and musty. Installing an AprilAire whole-home dehumidifier and sealing our return plenum completely transformed the air quality. Best home investment we have made.',
  },
  {
    name: 'Trevor & Hannah Lindqvist',
    city: 'Southlake, TX',
    service: 'Mitsubishi Garage Mini-Split',
    rating: 5,
    quote: 'Darnell’s crew installed a 24,000 BTU Mitsubishi mini-split in our 3-car garage gym. The exterior line hide matches our brick trim seamlessly, and you can barely hear it running while it holds 68°F in July.',
  },
  {
    name: 'Oakridge Dental Group',
    city: 'Irving / Las Colinas, TX',
    service: 'Commercial RTU Replacement',
    rating: 5,
    quote: 'Lone Star coordinated the crane lift on a Sunday morning for two 10-ton rooftop units so we didn’t lose a single patient appointment on Monday. True professionals.',
  },
];

export const CASE_STUDIES = [
  {
    title: '3,650 sq. ft. Two-Story Home — Solving a 9°F Upstairs Temperature Swing',
    location: 'Frisco, TX (Newman Village)',
    challenge: 'Homeowner had a 14-year-old single-stage 5-ton system with undersized return ductwork, causing upstairs bedrooms to hit 79°F while downstairs froze at 68°F, alongside $460 summer electric bills.',
    solution: 'Installed a 18.5 SEER2 Variable-Speed Inverter Heat Pump with a 3-zone motorized damper system, added a dedicated 14" upstairs return drop, and sealed all attic trunk lines.',
    results: ['Upstairs/downstairs variance reduced from 9°F to <1°F', 'Summer Oncor electricity consumption cut by 39%', 'Indoor humidity locked at 46% RH'],
  },
  {
    title: 'Midnight Emergency Compressor & Contactor Rescue During 106°F Heatwave',
    location: 'Dallas, TX (Preston Hollow)',
    challenge: 'Primary downstairs AC failed at 10:15 PM during a July heat advisory while hosting out-of-town family.',
    solution: 'GPS-dispatched truck arrived in 62 minutes, diagnosed a welded contactor and shorted compressor terminal harness, installed an OEM repair harness, hard-start kit, and recharged subcooling to factory spec.',
    results: ['Full 20°F supply-return cooling split restored before midnight', '$0 after-hours overtime surcharge', 'Backed by 2-year parts & labor guarantee'],
  },
  {
    title: '12,000 sq. ft. Medical & Dental Clinic — Zero-Downtime Sunday RTU Crane Swap',
    location: 'Las Colinas, TX',
    challenge: 'Two aging 10-ton R-22 rooftop package units failed simultaneously, threatening Monday morning clinic operations.',
    solution: 'Pre-staged two high-efficiency commercial rooftop units, executed a Sunday 6:30 AM crane lift with custom curb adapters, integrated programmable commercial thermostats, and balanced all 14 exam rooms.',
    results: ['Completed in 7 hours on a Sunday with zero lost clinic revenue', 'Qualified for $3,200 Oncor Commercial Custom Efficiency Rebate', 'Enrolled in quarterly SLA preventative maintenance'],
  },
];
