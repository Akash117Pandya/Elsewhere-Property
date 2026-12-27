// Shared editorial content: reviews, guest stories, values, FAQs and contact details.

export const REVIEWS = {
  r1: {
    id: 'r1',
    name: 'Ananya Sharma',
    city: 'Mumbai',
    date: 'March 2026',
    rating: 5,
    text: 'We came for a long weekend and left planning our next trip. The home was even better than the photos, and the local tips from the host made all the difference.',
  },
  r2: {
    id: 'r2',
    name: 'Rohan & Kavya',
    city: 'Bengaluru',
    date: 'February 2026',
    rating: 5,
    text: 'Spotless, peaceful and full of thoughtful touches — fresh filter coffee, extra towels, and a kitchen that made us want to cook. Check-in was effortless.',
  },
  r3: {
    id: 'r3',
    name: 'Meher Kapoor',
    city: 'Delhi',
    date: 'January 2026',
    rating: 5,
    text: 'Our kids did not want to leave the pool and honestly, neither did we. The host checked in once and then left us to enjoy our holiday. Just right.',
  },
  r4: {
    id: 'r4',
    name: 'Arjun Nair',
    city: 'Kochi',
    date: 'December 2025',
    rating: 5,
    text: 'Woke up to birdsong and a view I had only seen on postcards. The photos do not do justice to how calm this place feels.',
  },
  r5: {
    id: 'r5',
    name: 'Sanya Bhatia',
    city: 'Gurugram',
    date: 'November 2025',
    rating: 5,
    text: 'Immaculately kept, beautifully styled and genuinely warm hospitality. The breakfast was local, fresh and far better than any hotel buffet.',
  },
  r6: {
    id: 'r6',
    name: 'Vikram Rao',
    city: 'Hyderabad',
    date: 'October 2025',
    rating: 4,
    text: 'A wonderful base for exploring. The place was spotless and the bed was ridiculously comfortable. We will be back.',
  },
  r7: {
    id: 'r7',
    name: 'Ishaan Mehta',
    city: 'Pune',
    date: 'September 2025',
    rating: 5,
    text: 'The little things stood out — a hand-written note, great coffee, and a host who replied within minutes. Felt like staying at a friend’s beautiful home.',
  },
  r8: {
    id: 'r8',
    name: 'Tara Joshi',
    city: 'Jaipur',
    date: 'August 2025',
    rating: 5,
    text: 'Rainy afternoons on the sit-out with chai will stay with me for a long time. A rare place that feels even more peaceful than the pictures promise.',
  },
  r9: {
    id: 'r9',
    name: 'Devika Menon',
    city: 'Chennai',
    date: 'July 2025',
    rating: 5,
    text: 'Everything matched the listing, which is saying something. Clean linens, strong Wi-Fi for a work call, and wonderful food a short walk away.',
  },
  r10: {
    id: 'r10',
    name: 'Kabir Singh',
    city: 'Chandigarh',
    date: 'June 2025',
    rating: 5,
    text: 'We booked three nights and extended to five. The sunset from here is worth the trip alone.',
  },
  r11: {
    id: 'r11',
    name: 'Naina & Aditya',
    city: 'Ahmedabad',
    date: 'May 2025',
    rating: 5,
    text: 'A perfect anniversary escape. Quiet, private and beautifully looked after. The recommendations for local meals were spot on.',
  },
  r12: {
    id: 'r12',
    name: 'Farhan Qureshi',
    city: 'Kolkata',
    date: 'April 2025',
    rating: 4,
    text: 'Beautifully restored and full of character. A few stairs to climb, but the team helped with our bags and the stay was worth every step.',
  },
};

export const getReviewsForProperty = (property) =>
  (property?.reviewIds || []).map((id) => REVIEWS[id]).filter(Boolean);

export const TESTIMONIALS = [
  {
    quote:
      'I stopped opening ten tabs to plan a trip. Elsewhere found us a villa in Goa that felt like it was picked for us — and every detail matched what was promised.',
    name: 'Ananya Sharma',
    meta: 'Stayed at Casa Palolem · March 2026',
    initials: 'AS',
    tone: 'sage',
  },
  {
    quote:
      'The houseboat was the most magical two days of our Kerala trip. Our host’s team was kind, unhurried and thought of everything before we asked.',
    name: 'Rohan & Kavya',
    meta: 'Stayed at Kettuvallam Houseboat · February 2026',
    initials: 'RK',
    tone: 'clay',
  },
  {
    quote:
      'There is real care behind every listing. The pricing was clear from the start, check-in was simple, and the home felt exactly like the photographs.',
    name: 'Meher Kapoor',
    meta: 'Stayed at Cloudline Estate · January 2026',
    initials: 'MK',
    tone: 'forest',
  },
];

export const VALUES = [
  {
    icon: 'badge-check',
    title: 'Visited, not verified',
    text: 'A form and a few photos are not enough. Every home is visited by our team before it appears on Elsewhere.',
  },
  {
    icon: 'hand-coins',
    title: 'Fair to hosts',
    text: 'We keep commissions transparent and pay hosts on time, so they can keep caring for their homes and their guests.',
  },
  {
    icon: 'map-pin',
    title: 'Rooted in place',
    text: 'We look for stays that belong to their surroundings — local food, local craft, local people. Not a chain-hotel copy.',
  },
  {
    icon: 'leaf',
    title: 'Lighter footprints',
    text: 'From refill amenities to solar water heaters, we help hosts make small changes that add up to a lighter stay.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'We visit every home',
    text: 'Our team stays overnight, checks the beds, meets the hosts and walks the neighbourhood.',
  },
  {
    number: '02',
    title: 'We tell its story honestly',
    text: 'Real photographs, clear details and no stock descriptions. What you see is what greets you.',
  },
  {
    number: '03',
    title: 'We price it fairly',
    text: 'One clear nightly price, with fees shown before you reserve. No surprises at checkout.',
  },
  {
    number: '04',
    title: 'We stay close during your trip',
    text: 'A real person on call, from the moment you reserve until you are safely back home.',
  },
];

export const FAQS = [
  {
    question: 'How are stays selected for Elsewhere?',
    answer:
      'Our team finds homes through local recommendations and host applications. Every home is visited overnight before it goes live, and reviewed again each year. We look for comfort, cleanliness, honest hosting and a real sense of place.',
  },
  {
    question: 'What is included in the price I see?',
    answer:
      'The nightly price covers the home and its listed amenities. Cleaning and service fees, plus applicable GST, are shown as a full breakdown before you reserve. There are no hidden charges added later.',
  },
  {
    question: 'Can I cancel or change my reservation?',
    answer:
      'Yes. Most homes offer free cancellation up to seven days before check-in. The exact window for your stay is shown on the property page and in your confirmation. To change dates, write to us and we will help.',
  },
  {
    question: 'Is it safe to book with Elsewhere?',
    answer:
      'Every host and home is verified by our team. Payments are held securely and released to the host only after check-in. Our support team is available every day, 8 am to 10 pm IST.',
  },
  {
    question: 'I am travelling with a pet. Can you help?',
    answer:
      'Several of our homes are pet friendly. Use the “Pet friendly” filter on the Explore page to see them, and mention your pet when you reserve so the host can prepare.',
  },
  {
    question: 'How do I list my home?',
    answer:
      'Fill in the host form on our About page or write to hosts@elsewhere.in. A member of our host team will reply within two working days and arrange a visit at a time that suits you.',
  },
];

export const CONTACT_TOPICS = [
  'Help with an existing reservation',
  'Planning a trip or group stay',
  'Become a host',
  'Press or partnerships',
  'Something else',
];

export const CONTACT_DETAILS = [
  {
    icon: 'mail',
    label: 'Write to us',
    value: 'hello@elsewhere.in',
    note: 'For bookings and general questions',
    href: 'mailto:hello@elsewhere.in',
  },
  {
    icon: 'phone',
    label: 'Call or WhatsApp',
    value: '+91 80 4712 8800',
    note: 'Every day, 8 am – 10 pm IST',
    href: 'tel:+918047128800',
  },
  {
    icon: 'map-pin',
    label: 'Visit our studio',
    value: '12 Lavelle Road, Bengaluru 560001',
    note: 'By appointment, Monday to Friday',
    href: null,
  },
];

export const HOST_BENEFITS = [
  'A dedicated host partner from your first call',
  'Professional photography and listing copy, on us',
  'Damage cover up to ₹5 lakh on every confirmed stay',
  'Payouts within 48 hours of guest check-in',
];
