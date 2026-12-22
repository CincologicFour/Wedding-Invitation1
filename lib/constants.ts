// Wedding couple information
export const COUPLE = {
  groom: 'Ali Jawad',
  bride: 'Saniya Fatema',
  groomParents: 'Mrs. Sharmin & Mr. Rizwan Kapasi',
  groomGrandparents: 'Mrs. Parvin Banu & Mr. Mustakali Kapasi',
  brideParents: 'Mrs. Kaniz Ben & Mr. Mukhtar Hussain Darediya',
  closingFrom: 'Mustakali Mohammad Ali Kapasi & Family',
}

// Contact information
export const CONTACT = {
  phoneDisplay: '+91 94095 94504',
  whatsapp: 'https://wa.me/919409594504',
  email: 'kapasi.rizvan@gmail.com',
}

// Event information
export const EVENTS = [
  {
    id: 'mehfil',
    name: 'Mehfil-e-Zehra',
    date: new Date('2026-12-27T11:30:00+05:30'),
    dateLabel: '27th December 2026',
    time: '11:30 AM',
    note: 'Followed by Lunch after Namaz-e-Zohrain',   
    venue: 'Roza-e-Masumeen',
    address: 'Mahuva, Gujarat, India',
    mapsLink: 'https://maps.app.goo.gl/R28tyW2oVcD9oZD69',
    image: '/images/lamp1.png',
    calStart: '20261227T060000Z', // 11:30 AM IST
    calEnd: '20261227T080000Z',
  },
  {
    id: 'nikah',
    name: 'Nikah Ceremony',
    date: new Date('2027-01-10T00:00:00+03:00'),
    dateLabel: '10th January 2027',
    time: '', // TODO: add Nikah time
    venue: 'Holy Shrine of Imam Ali (A.S.)',
    address: 'Najaf-e-Ashraf, Iraq',
    mapsLink: 'https://maps.app.goo.gl/sZCHxLNixReravSa9',
    image: '/images/Nikah.png',
    calStart: '20270110', // all-day until the Nikah time is fixed
    calEnd: '20270111',
  },
]

// The Gujarat -> Najaf journey section.
export const JOURNEY = {
  distance: '',
  stops: [
    {
      eventId: 'mehfil',
      city: 'Mahuva',
      lon: 71.77,
      lat: 21.08,
    },
    {
      eventId: 'nikah',
      city: 'Najaf-e-Ashraf',
      lon: 44.33,
      lat: 32.0,
    },
  ],
}

// "Add to calendar" link (opens Google Calendar; works on every phone)
export function googleCalendarUrl(event: (typeof EVENTS)[number]) {
  const params = new URLSearchParams({
    text: `${event.name} - ${COUPLE.groom} & ${COUPLE.bride}`,
    dates: `${event.calStart}/${event.calEnd}`,
    details: `You are invited to the ${event.name} of ${COUPLE.groom} & ${COUPLE.bride}.`,
    location: `${event.venue}, ${event.address}`,
  })
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&${params.toString()}`
}

// "Our Story" photos. Put your photos in /public/images/story/ and list them here.
// While this list is empty the Our Story section stays hidden.
// Example: { src: '/images/story/1.jpg', caption: 'Where it began' }
export const STORY_PHOTOS: { src: string; caption?: string }[] = []

// Wedding color palette
export const COLORS = {
  maroon: '#4B0D1F',
  darkWine: '#6A1A2B',
  gold: '#D4AF37',
  softGold: '#E6C97A',
  cream: '#F7E9D7',
  champagne: '#F1D6B8',
}

// Islamic prayer times (example)
export const DUA_CONTENT = {
  title: 'Dua for the Newlyweds',
  text: 'May Allah bless this union with love, compassion, and happiness. May He grant them wisdom, patience, and prosperity in their married life.',
  arabicText:
    'اللهم بارك لهما وبارك عليهما وجمع بينهما في خير',
}

// Gallery sections
export const GALLERY_SECTIONS = [
  { id: 'engagement', name: 'Engagement' },
  { id: 'prewedding', name: 'Pre-Wedding' },
  { id: 'family', name: 'Family Photos' },
]

// Social media links (optional)
export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  twitter: 'https://twitter.com',
}
