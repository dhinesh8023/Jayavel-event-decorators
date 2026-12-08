export const CATERING_SHOWCASE_PHOTOS = [
  {
    id: 'cat-pic-1',
    title: 'Uniformed Banana Leaf Service Team',
    category: 'Jayavel Catering Service',
    image: '/images/catering/jayavel-catering-1.jpg'
  },
  {
    id: 'cat-pic-2',
    title: 'Direct Owner Supervision & Guest Care',
    category: 'Marriage & Reception Dining',
    image: '/images/catering/jayavel-catering-2.jpg'
  },
  {
    id: 'cat-pic-3',
    title: 'Traditional Dining Hall Virundhu Setup',
    category: 'Hygienic Catering Service',
    image: '/images/catering/jayavel-catering-3.jpg'
  },
  {
    id: 'cat-pic-4',
    title: 'Fresh Banana Leaf Feast Serving',
    category: 'Tamil Nadu Wedding Meals',
    image: '/images/catering/jayavel-catering-4.jpg'
  },
  {
    id: 'cat-pic-5',
    title: 'Crispy Chicken 65 & Event Starters',
    category: 'Snacks & Non-Veg',
    image: '/images/catering/chicken-65.jpg'
  },
  {
    id: 'cat-pic-6',
    title: 'Evening Snacks & Live Counter',
    category: 'Snacks & Party Menu',
    image: '/images/catering/chaat-counter.jpg'
  },
  {
    id: 'cat-pic-7',
    title: 'Warm Saffron Gulab Jamun',
    category: 'Sweets & Birthday Menu',
    image: '/images/catering/gulab-jamun.jpg'
  },
  {
    id: 'cat-pic-8',
    title: 'Pista & Badam Kulfi',
    category: 'Desserts & Ice Cream',
    image: '/images/catering/kulfi.jpg'
  },
  {
    id: 'cat-pic-9',
    title: 'Authentic South Indian Filter Coffee',
    category: 'Marriage Breakfast & Snacks',
    image: '/images/catering/filter-coffee.jpg'
  }
];

/**
 * Additional complimentary / standard items available across all food menu sections.
 */
export const ADDITIONAL_FOOD_ITEMS = [
  { id: 'add-banana', name: 'Banana (வாழைப்பழம்)', tag: 'Additional' },
  { id: 'add-water', name: 'Water Bottle (தண்ணீர் பாட்டில்)', tag: 'Additional' },
  { id: 'add-payasam', name: 'Payasam (பாயசம்)', tag: 'Additional' }
];

/**
 * Tamil Nadu Event Catering Sections + Dedicated North Indian Food Section.
 * Every single section contains two explicit sub-sections: Veg Food & Non-Veg Food.
 */
export const CATERING_SECTIONS = [
  {
    id: 'marriage-breakfast',
    title: 'Marriage Breakfast',
    tamilLabel: 'திருமண காலை உணவு (Tamil Nadu Traditional)',
    region: 'Tamil Nadu',
    image: '/images/catering/filter-coffee.jpg',
    vegItems: [
      { id: 'mb-v1', name: 'Ghee Ven Pongal & Arachuvitta Sambar', tag: 'Veg' },
      { id: 'mb-v2', name: 'Soft Mallige Idli, Mini Uttapam & Medhu Vadai', tag: 'Veg' },
      { id: 'mb-v3', name: 'Poori with Urulaikizhangu Masala', tag: 'Veg' },
      { id: 'mb-v4', name: 'Rava Kesari / Pineapple Kesari & 3 Chutneys', tag: 'Veg' },
      { id: 'mb-v5', name: 'Kumbakonam / Dharmapuri Degree Filter Coffee', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'mb-nv1', name: 'Soft Idli & Appam with Nattu Kozhi Kulambu', tag: 'Non-Veg' },
      { id: 'mb-nv2', name: 'Idiyappam with Traditional Mutton Paya', tag: 'Non-Veg' },
      { id: 'mb-nv3', name: 'Flaky Parotta with Chicken Salna', tag: 'Non-Veg' },
      { id: 'mb-nv4', name: 'Pepper Egg Roast / Omelette Station', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'marriage-dinner',
    title: 'Marriage Dinner',
    tamilLabel: 'திருமண இரவு விருந்து (Tamil Nadu Traditional)',
    region: 'Tamil Nadu',
    image: '/images/catering/wedding-feast.jpg',
    vegItems: [
      { id: 'md-v1', name: 'Traditional Tamil Nadu Banana Leaf Virundhu', tag: 'Veg' },
      { id: 'md-v2', name: 'Coconut Milk Pulao / Kuska & Veg Kurma', tag: 'Veg' },
      { id: 'md-v3', name: 'Aviyal, Vazhakkai Poriyal, Kootu & Appalam', tag: 'Veg' },
      { id: 'md-v4', name: 'Arachuvitta Sambar, Milagu Rasam & Curd Rice', tag: 'Veg' },
      { id: 'md-v5', name: 'Elaneer Payasam, Mysore Pak & Ice Cream', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'md-nv1', name: 'Dharmapuri Seeraga Samba Mutton Biryani', tag: 'Non-Veg' },
      { id: 'md-nv2', name: 'Seeraga Samba Chicken Biryani & Brinjal Gravy', tag: 'Non-Veg' },
      { id: 'md-nv3', name: 'Crispy Chicken 65 & Pepper Chicken Fry', tag: 'Non-Veg' },
      { id: 'md-nv4', name: 'Mutton Chukka with Parotta & Salna', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'reception-lunch',
    title: 'Reception Lunch',
    tamilLabel: 'வரவேற்பு மதிய விருந்து (Tamil Nadu Traditional)',
    region: 'Tamil Nadu',
    image: '/images/catering/south-indian-meals.jpg',
    vegItems: [
      { id: 'rl-v1', name: 'Grand Banana Leaf Wedding Sadhya / Virundhu', tag: 'Veg' },
      { id: 'rl-v2', name: 'Ghee Sambar Sadham, Vatha Kuzhambu & Rasam', tag: 'Veg' },
      { id: 'rl-v3', name: 'Urulaikizhangu Kara Curry & Beans Usili', tag: 'Veg' },
      { id: 'rl-v4', name: 'Paal Payasam, Jangiri & Hot Gulab Jamun', tag: 'Veg' },
      { id: 'rl-v5', name: 'Thayir Pachadi, Pickle & Beeda', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'rl-nv1', name: 'Special Mutton Dum Biryani with Onion Raita', tag: 'Non-Veg' },
      { id: 'rl-nv2', name: 'Vanjaram / Vavval Tawa Fish Fry', tag: 'Non-Veg' },
      { id: 'rl-nv3', name: 'Nattu Kozhi Varuval & Boiled Egg Masala', tag: 'Non-Veg' },
      { id: 'rl-nv4', name: 'Mutton Pepper Roast & Chicken Lollipop', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'reception-dinner',
    title: 'Reception Dinner',
    tamilLabel: 'வரவேற்பு இரவு விருந்து (Tamil Nadu Traditional)',
    region: 'Tamil Nadu',
    image: '/images/catering/biryani.jpg',
    vegItems: [
      { id: 'rd-v1', name: 'Live Kal Dosa, Podi Dosa & Idiyappam Counter', tag: 'Veg' },
      { id: 'rd-v2', name: 'Parotta & Veg Salna / Chettinad Veg Kurma', tag: 'Veg' },
      { id: 'rd-v3', name: 'Gobi 65, Veg Manchurian & Mini Vadai', tag: 'Veg' },
      { id: 'rd-v4', name: 'Curd Rice with Pomegranate & Carrot Halwa', tag: 'Veg' },
      { id: 'rd-v5', name: 'Kulfi / Scoop Ice Cream & Rose Milk', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'rd-nv1', name: 'Seeraga Samba Chicken & Mutton Biryani', tag: 'Non-Veg' },
      { id: 'rd-nv2', name: 'Kal Dosa / Parotta with Mutton Kari Kuzhambu', tag: 'Non-Veg' },
      { id: 'rd-nv3', name: 'Chicken 65 Bone-in / Boneless & Pepper Fry', tag: 'Non-Veg' },
      { id: 'rd-nv4', name: 'Egg Kothu Parotta Live Counter', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'birthday-menu',
    title: 'Birthday Menu',
    tamilLabel: 'பிறந்தநாள் விருந்து (Tamil Nadu Special)',
    region: 'Tamil Nadu',
    image: '/images/catering/gulab-jamun.jpg',
    vegItems: [
      { id: 'bd-v1', name: 'Tamil Style Veg Pulao & Cauliflower 65', tag: 'Veg' },
      { id: 'bd-v2', name: 'Mini Masala Dosa & Sambar Vadai', tag: 'Veg' },
      { id: 'bd-v3', name: 'Sweet Corn, Veg Cutlet & Tomato Sauce', tag: 'Veg' },
      { id: 'bd-v4', name: 'Hot Gulab Jamun with Vanilla / Butterscotch Ice Cream', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'bd-nv1', name: 'Chicken Biryani & Boneless Chicken 65', tag: 'Non-Veg' },
      { id: 'bd-nv2', name: 'Madurai Mutton Kola Urundai', tag: 'Non-Veg' },
      { id: 'bd-nv3', name: 'Chicken Fried Rice & Chilli Chicken (Tamil Style)', tag: 'Non-Veg' },
      { id: 'bd-nv4', name: 'Egg Masala & Pepper Chicken Bites', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'party-menu',
    title: 'Party Menu',
    tamilLabel: 'பார்ட்டி மெனு (Tamil Nadu Celebration)',
    region: 'Tamil Nadu',
    image: '/images/catering/chicken-65.jpg',
    vegItems: [
      { id: 'pt-v1', name: 'Gobi 65, Mushroom Pepper Fry & Baby Corn Fry', tag: 'Veg' },
      { id: 'pt-v2', name: 'Ghee Kuska, Parotta & Chettinad Veg Gravy', tag: 'Veg' },
      { id: 'pt-v3', name: 'Curd Semiya / Bagalabath & Boondi Laddu', tag: 'Veg' },
      { id: 'pt-v4', name: 'Fresh Fruit Custard & Badam Kheer', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'pt-nv1', name: 'Chettinad Pepper Chicken & Chicken 65', tag: 'Non-Veg' },
      { id: 'pt-nv2', name: 'Mutton Sukka Varuval & Fish Finger', tag: 'Non-Veg' },
      { id: 'pt-nv3', name: 'Seeraga Samba Mutton / Chicken Biryani', tag: 'Non-Veg' },
      { id: 'pt-nv4', name: 'Kothu Parotta with Chicken Salna', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'baby-shower-menu',
    title: 'Baby Shower Menu',
    tamilLabel: 'வளைகாப்பு / சீமந்தம் விருந்து (Tamil Nadu)',
    region: 'Tamil Nadu',
    image: '/images/catering/south-indian-meals.jpg',
    vegItems: [
      { id: 'bs-v1', name: '5-Variety Traditional Rice (Elumichai, Puli, Thengai, Thayir, Sakkarai Pongal)', tag: 'Veg' },
      { id: 'bs-v2', name: 'Crispy Ulundhu Vadai & Masala Vadai', tag: 'Veg' },
      { id: 'bs-v3', name: 'Aviyal, Potato Fry, Appalam & Mango Pachadi', tag: 'Veg' },
      { id: 'bs-v4', name: 'Traditional Paal Payasam & Boondi Laddu', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'bs-nv1', name: 'Seeraga Samba Chicken Biryani & Raita', tag: 'Non-Veg' },
      { id: 'bs-nv2', name: 'Nattu Kozhi Roast & Mutton Kuzhambu with Rice', tag: 'Non-Veg' },
      { id: 'bs-nv3', name: 'Egg Podimas & Chicken 65', tag: 'Non-Veg' },
      { id: 'bs-nv4', name: 'Fish Curry & Crispy Fish Fry', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'snacks-menu',
    title: 'Snacks & Catering Staff Pricing',
    tamilLabel: 'சிற்றுண்டி & பணியாளர் கட்டண விவரம்',
    region: 'Tamil Nadu',
    image: '/images/catering/chaat-counter.jpg',
    isSnacksWithPricing: true,
    pricingDetails: {
      sampleGuests: 1500,
      salaryPerCateringPerson: 1000,
      recommendedStaffFor1500: 25,
      packages: [
        {
          label: 'Veg Snacks Service (Per 1,500 People Scale)',
          staffNote: 'Catering Person Salary: ₹1,000 / person (e.g., 25 servers = ₹25,000 service charge)',
          snackNote: 'Configurable per-plate snacks rate finalized with M. Jayavel based on chosen items'
        },
        {
          label: 'Veg + Non-Veg Grand Snacks (Per 1,500 People Scale)',
          staffNote: 'Catering Person Salary: ₹1,000 / person (1,500 guests scale with dedicated live-fry & serving team)',
          snackNote: 'Includes hot live counters, tea/coffee & disposable / leaf serving arrangement'
        }
      ]
    },
    vegItems: [
      { id: 'sn-v1', name: 'Hot Medhu Vadai, Onion Bajji & Vazhakkai Bajji', tag: 'Veg' },
      { id: 'sn-v2', name: 'Kara Pori, Sundal & Murukku Welcome Packs', tag: 'Veg' },
      { id: 'sn-v3', name: 'Crispy Veg Samosa, Veg Puff & Cutlet', tag: 'Veg' },
      { id: 'sn-v4', name: 'Degree Filter Coffee, Masala Chai & Badam Milk', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'sn-nv1', name: 'Chicken 65 Skewers & Pepper Chicken Pops', tag: 'Non-Veg' },
      { id: 'sn-nv2', name: 'Madurai Mutton Kola Urundai Bites', tag: 'Non-Veg' },
      { id: 'sn-nv3', name: 'Hot Egg Bonda & Bakery Egg Puff', tag: 'Non-Veg' },
      { id: 'sn-nv4', name: 'Crispy Fish Fingers & Mint Dip', tag: 'Non-Veg' }
    ]
  },
  {
    id: 'north-indian-food',
    title: 'North Indian Food (Separate Section)',
    tamilLabel: 'நார்த் இந்தியன் உணவு (தனிப் பிரிவு)',
    region: 'North Indian',
    image: '/images/catering/paneer-naan.jpg',
    vegItems: [
      { id: 'ni-v1', name: 'Butter Naan, Garlic Naan & Tandoori Roti', tag: 'Veg' },
      { id: 'ni-v2', name: 'Paneer Butter Masala & Kadai Paneer', tag: 'Veg' },
      { id: 'ni-v3', name: 'Dal Makhani, Jeera Pulao & Veg Dum Biryani', tag: 'Veg' },
      { id: 'ni-v4', name: 'Chole Bhature, Gobi Manchurian & Rasmalai', tag: 'Veg' }
    ],
    nonVegItems: [
      { id: 'ni-nv1', name: 'Classic Butter Chicken & Chicken Tikka Masala', tag: 'Non-Veg' },
      { id: 'ni-nv2', name: 'Mutton Rogan Josh & Kadai Chicken', tag: 'Non-Veg' },
      { id: 'ni-nv3', name: 'Tandoori Chicken & Chicken Malai Tikka', tag: 'Non-Veg' },
      { id: 'ni-nv4', name: 'Hyderabadi / Mughlai Chicken Dum Biryani', tag: 'Non-Veg' }
    ]
  }
];
