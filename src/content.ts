// Everything the site says about prices, hours and contact details.
// Change a number here and every part of the page follows, including the
// hours picker and the WhatsApp message.

export const hourly = 1000

// Times are on a 24-hour clock. A pass that ends the next morning, such as
// Night, has an end that is smaller than its start.
export const passes = [
  { name: 'Morning', start: 8, end: 12, price: 3000 },
  { name: 'Afternoon', start: 12, end: 17, price: 4000 },
  { name: 'Night', start: 18, end: 6, price: 5000 },
]

// Every plan is open round the clock.
export const plans = [
  { name: 'Weekly', one: 'week', many: 'weeks', days: 7, price: 15000 },
  { name: 'Half month', one: 'half month', many: 'half months', days: 15, price: 25000 },
  {
    name: 'Monthly',
    one: 'month',
    many: 'months',
    days: 30,
    price: 40000,
    extra: 'Free shawarma or chicken and chips, once a month',
  },
]

export const included = ['fast Wi-Fi', 'air conditioning', 'the lounge', 'free parking']

export const contact = {
  address: 'No. 32, Awolowo Avenue, beside GTBank, Bodija, Ibadan',
  phone: '0810 718 0312',
  phoneLink: 'tel:+2348107180312',
  whatsapp: 'https://wa.me/2348107180312',
  email: 'sebastienohub@gmail.com',
  instagram: 'https://www.instagram.com/sebshub_co',
  x: 'https://x.com/sebshub_co',
  handle: '@sebshub_co',
  map: 'https://www.google.com/maps/place/Sebs+Hub/@7.41678,3.9045768,17z/data=!3m1!4b1!4m6!3m5!1s0x10398d0038eb366d:0xd1cd1cde7c95f7ac!8m2!3d7.41678!4d3.9045768!16s%2Fg%2F11x82ytchf',
}

// Short, word-for-word quotes from the Google listing.
export const reviews = [
  { quote: 'Practically the best in Ibadan. 24/7 light and WiFi', name: 'Abimfoluwa Aderonmu' },
  { quote: 'You can actually do night hours of work here.', name: 'Esther Amata' },
]
