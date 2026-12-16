export const WA = '628113810123';
export const open = (name) => window.dispatchEvent(new CustomEvent('mmp:dialog', { detail: name }));
export const plan = (d) => { window.dispatchEvent(new CustomEvent('mmp:plan', { detail: d })); };

// line = height of the pool's far edge in the photo; pool = its four corners (x, y from 0 to 1)
export const HERO = [
  { id: 'h1', w: 1600, h: 1067, line: 0.655, pool: [[0.255, 0.655], [0.732, 0.655], [0.99, 1], [0.03, 1]], alt: 'A guest standing at the edge of the infinity pool at dusk, mirrored in the water' },
  { id: 'h2', w: 1600, h: 1067, line: 0.617, pool: [[0.26, 0.617], [0.72, 0.617], [1, 1], [-0.02, 1]], alt: 'A couple holding hands on the pool edge at sunset' },
  { id: 'h3', w: 1600, h: 1067, line: 0.572, pool: [[0.31, 0.572], [0.67, 0.572], [0.97, 1], [0.08, 1]], alt: 'A woman in a blue dress crossing the pool edge on a clear morning' },
  { id: 'h4', w: 1920, h: 1280, line: 0.636, pool: [[0.446, 0.636], [0.573, 0.636], [0.7, 1], [0.355, 1]], alt: 'The long infinity pool above the forest and the sea' },
];

export const STORY = [
  { id: '2007', img: 'path', at: [0.5, 0.5], alt: 'A misty path through the plantation forest', text: 'Our story began in 2007 with five hectares of abandoned coffee and some of the best views on the island. The founders met Gede Uliadnyana, then a young hospitality graduate, who helped them find the land. They mortgaged their house in Europe to pay for it and never looked back. Gede is now the General Manager of the resort he helped to begin.' },
  { id: '2009', img: 'grove', at: [0.2, 0.72], alt: 'A single pool villa among the trees with volcanoes behind', text: 'The resort opened in 2009 with a handful of villas, largely built by local workers to a master plan by the Balinese architect Popo Danes. The density was kept very low to give guests privacy and protect the environment. Some years later, the architect Era Anastasia revived ancient building techniques here for the Bamboo Community Hall, the Bamboo Spa and the front office.' },
  { id: 'Today', img: 'estate', at: [0.72, 0.5], alt: 'The whole estate from above, with its pools, villas and forest', text: 'The estate now covers 11 hectares, and both the resort and the plantation are run by a 100% Balinese team of some 150 colleagues. The plantation is productive again, and Munduk Coffee exports what it grows. Part of the money from coffee sales goes back to the villages of Gobleg and Munduk through the Munduk Foundation, which supports local projects and community development.' },
];

export const VILLAS = [
  { id: 'suite', name: 'Luxury Suite', size: 60, guests: 3, has: 'Private terrace and terrazzo bathtub, facing the rainforest and valley', pos: '50% 50%' },
  { id: 'one', name: 'One Bedroom Villa', size: 95, guests: 3, has: 'Heated jacuzzi, outdoor rain shower and views to the Java Sea', pos: '50% 45%' },
  { id: 'onepool', img: 'grove', name: 'One Bedroom Pool Villa', size: 110, guests: 3, has: 'Heated pool and jacuzzi, fireplace, gazebo and butler', pos: '50% 60%' },
  { id: 'two', name: 'Two Bedroom Pool Villa', size: 130, guests: 5, has: 'Heated pool and jacuzzi, fireplace and butler', pos: '50% 55%' },
  { id: 'pres', name: 'Presidential Suite', size: 200, guests: 5, has: '12 m heated pool, jacuzzi, fire pit, library and butler', pos: '50% 60%' },
  { id: 'five', name: 'Five Bedroom Pool Villa', size: 260, guests: 15, has: 'Infinity pool, jacuzzi and butler, with one extra bed per room', pos: '50% 50%' },
];

export const COFFEE = [
  { id: 'grow', name: 'Grow', alt: 'Green and red coffee cherries on the branch', text: 'Coffee grows here at about 1,200 metres, under shade trees that hold water in the soil and bring back birds and insects. A young tree needs around three years before it bears fruit.' },
  { id: 'pick', name: 'Pick', alt: 'A farmer picking coffee cherries by hand', text: 'Arabica and Robusta cherries are picked by hand when they turn their deepest crimson, usually between April and August. The whole harvest is only a few tonnes of beans.' },
  { id: 'dry', name: 'Dry', alt: 'Guests raking red coffee cherries on a drying bed', text: 'The cherries are spread out and dried, a step that unlocks the aromas hidden inside the beans. In harvest season, guests can join the farmers and help with the work.' },
  { id: 'roast', name: 'Roast', alt: 'Dark beans turning in the roaster', text: 'Beans are roasted on the estate, in a roastery that guests can visit. Everything you drink here is homegrown, including an espresso blend sourced entirely from Bali.' },
  { id: 'taste', name: 'Taste', alt: 'Guests at a coffee tasting in the bamboo hall', text: 'Finish with a cupping session, from smooth espressos to complex single origins. Guests on the coffee tour take home a gift of the Premium Breakfast Blend.' },
];

export const TABLE = [
  { id: 'mimpi', name: 'MiMPi Restaurant', open: [[7, 23]], hours: '7:00 AM to 11:00 PM', text: 'Island views and Indonesian, Balinese and Asian dishes, with vegetables from our own gardens. You can also book a private dinner in a gazebo under the stars.', alt: 'MiMPi Restaurant lit up behind the pool at dusk', alt2: 'A table for two set in a gazebo at sunset' },
  { id: 'cafe', name: 'Bamboo Clubhouse Café', short: 'Bamboo Café', open: [[8, 22]], hours: '8:00 AM to 10:00 PM', text: 'An open-air bamboo café above the organic garden, for fresh meals and handmade drinks. Sit in a ranggon, the raised hut farmers once used to watch over their fields.', alt: 'A raised bamboo hut in evening light', alt2: 'Inside the bamboo clubhouse at night' },
  { id: 'bar', name: 'Sunset Bar', open: [[13, 23]], hours: '1:00 PM to 11:00 PM', text: 'Cocktails and traditional snacks beside the lower infinity pool. The terrace looks over the hills of North Bali to the sea, so come before the sun goes down.', alt: 'Guests on the Sunset Bar terrace at dusk', alt2: 'Three cocktails beside the pool' },
  { id: 'warung', name: 'Warung Bongkot', open: [[13, 16.5], [18.5, 23]], hours: '1:00 to 4:30 PM and 6:30 to 11:00 PM', text: 'North Balinese recipes passed down through local families, made to share. Try the North Bali Sampler with a range of sambals, from mild to fiery.', alt: 'The entrance of Warung Bongkot between red umbrellas', alt2: 'North Balinese dishes in clay bowls' },
  { id: 'rasa', name: 'Rasa Alam', open: [], hours: 'Ask us for session times', text: 'A quiet place in the rainforest for learning through taste. Join a Balinese herbal drink demonstration or a guided tasting of our own infused arak.', alt: 'Rasa Alam among the trees from above', alt2: 'Fresh herbal drinks with their ingredients' },
];

export const DAYS = [
  { id: 'walk', name: 'Plantation walk', time: '60 to 90 minutes', price: 'Free for guests', text: 'Walk the estate with a guide and learn about its coffee, wildflowers and rainforest trees. You can also explore the winding paths at your own pace.', alt: 'A guest walking among coffee trees' },
  { id: 'falls', name: 'Twin waterfalls', time: '2 to 3 hours', price: 'IDR 950k for two', text: 'Trek through coffee, vegetable gardens and bamboo to the Banyumala Twin Waterfalls, which fall more than 25 metres into clear pools you can swim in.', alt: 'Banyumala Twin Waterfalls in the forest' },
  { id: 'lake', name: 'Lake Tamblingan', time: '2 to 3 hours', price: 'IDR 1,000k for two, with canoe', text: 'Go down through rainforest to a lake inside a volcanic crater. Cross the still water in a traditional canoe and see how the local fishermen live.', alt: 'Wooden canoes on the shore of Lake Tamblingan' },
  { id: 'ride', name: 'Horse ride', time: '40 to 60 minutes', price: 'IDR 435k per person', text: 'Ride past tangerine groves, hydrangea fields and a bamboo forest with an experienced horseman beside you. A short paddock ride suits all ages.', alt: 'Two guests riding horses' },
  { id: 'spa', name: 'Bamboo Spa', time: '2 hours', price: 'IDR 900,000', text: 'A scrub made with coffee, then an aromatherapy massage and a bath of flower petals, under a tall bamboo roof covered with grass.', alt: 'The round bamboo lounge of the spa' },
  { id: 'wed', name: 'Mountain wedding', time: 'Planned with you', price: 'Ask for a proposal', text: 'Exchange vows in the highlands with a traditional Balinese blessing or the Mountain Magic package. One team looks after every detail of the day.', alt: 'A couple in traditional Balinese wedding dress' },
];

export const GIFTS = [[3, 'A 30-minute Balinese massage'], [4, 'A 40-minute horse ride'], [5, 'One-way transfer, anywhere in Bali']];

const two = 'up to 2 guests';
export const PRICES = [
  ['Easy treks', [['Plantation walk', '60 to 90 min', 'Free'], ['Munduk Coffee Experience, daily 11:00 AM', '1 to 2 hours', 'IDR 250,000 per person'], ['Beyond the Plantation village walk', '1 to 2 hours', 'IDR 475k, up to 4 guests'], ['Pak Santi’s waterfalls and nature trail', '1 to 1.5 hours', 'IDR 150k per person'], ['Banyumala Twin Waterfalls', '2 to 3 hours', `IDR 950k, ${two}`], ['Tamblingan Lake rainforest', '2 to 3 hours', `IDR 850k, or 1,000k with canoe, ${two}`]]],
  ['Longer treks', [['Empelan Waterfall', '2 to 3 hours', `IDR 850k, ${two}`], ['Waterfall, plantation and rice paddy', '3 to 4 hours', `IDR 900k, ${two}`], ['Twin lakes of Buyan and Tamblingan', '3 to 5 hours', `IDR 1,200k, ${two}`], ['Rainforest and sacred Lake Tamblingan', '3 to 5 hours', `IDR 1,800k with lunch box, ${two}`], ['Waterfall Bonanza', '2 to 4 hours', `IDR 1,200k, ${two}`], ['Pucak Mangu summit', '6 to 7 hours', `IDR 2,250k, ${two}`]]],
  ['Cycling and riding', [['Gobleg Plateau cycling', '1 to 2 hours', `IDR 400k, ${two}`], ['Banyumala Waterfalls cycling', '1 to 2 hours', `IDR 850k, ${two}`], ['Cycle, trek and canoe', '2 to 3 hours', `IDR 1,000k, ${two}`], ['Horse ride', '40 to 60 min', 'IDR 435k per person'], ['Paddock ride', '10 or 15 min', 'IDR 50k or 100k']]],
  ['Bamboo Spa packages', [['Coffee Body Scrub and Aromatherapy Massage', '2 hours', 'IDR 900,000'], ['Ultimate Coffee Rejuvenation Ritual', '4 hours', 'IDR 1,750,000'], ['Meet the Healer', '1 hour massage and consultation', 'IDR 590,000 per person']]],
];
export const FAQ = [
  ['Where is the resort?', 'In Gobleg Village in the highlands of North Bali, inside a working coffee plantation. It is about 10 minutes from Lake Tamblingan, 40 minutes from Lovina Beach and 2.5 hours by car from the airport, depending on traffic.'],
  ['When are check-in and check-out?', 'Check-in is at 14:30 and check-out is at 11:30. Early check-in and late check-out are possible when rooms are free.'],
  ['What is the weather like?', 'It can be fresh in the mountains, so bring warm clothes. The rainy season runs from November to March.'],
  ['When are the pools open?', 'The two heated infinity pools and the jacuzzi are open from 8 AM to 8 PM.'],
  ['Do children pay extra?', 'Children under 11 stay free when they share an existing bed with their parents. Baby cots and high chairs are free on request, when available.'],
  ['What should I leave at home?', 'Drones, pets, durians and outside food are not allowed at the resort.'],
];
export const REVIEWS = [
  ['Sean Strecker', 'My wife and I stayed at Munduk Moding Plantation recently and it was a magical experience. The atmosphere up in the highlands was amazing, even though it was quite cloudy. The vibe was like nothing I\'d experienced before.'],
  ['Adam Jonson', 'A peaceful and tranquil atmospere away from crowds with breathtaking views especially during breakfast. The staff were incredibly friendly and welcoming.'],
  ['ROMAN', 'My father and I had a wonderful stay at Munduk Moding Plantation. The breathtaking views, beautiful nature, peaceful atmosphere and excellent service made our stay truly memorable.'],
  ['chris blum', 'A wonderful resort with very attentive staff. We enjoyed our stay thoroughly and hope to be back to enjoy the views, the activities, the coffee and most of all the excellent service.'],
];
export const TERMS = [
  'Activity, spa and riding prices are subject to 21% tax and service charge.',
  'Trek and tour prices are for up to 2 guests unless stated. Extra guests pay IDR 75k to 200k each, depending on the activity.',
  'Activities cancelled on the day at or after 8:00 AM are charged in full. Spa treatments can be cancelled up to four hours before.',
  'The Hidden Highland Escape offer is valid until 31 March 2027. It is not available from 20 December 2026 to 5 January 2027.',
  'Lost or damaged room keys cost IDR 100,000. Lost property is kept for 30 days.',
  'Drinks brought from outside carry a charge.',
];
