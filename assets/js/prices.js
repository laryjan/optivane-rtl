/* Optivane 1.0.0: sample price list and home visit zones. The lens builders, the booking form and the ZIP code check read this file.
   jobs: price of each kind of glasses in the lens builder: first = the first pair, more = each further pair, service = the service page.
   maxUnits: most pairs the builder offers. diagnostic: the adult eye exam. visits: exams and repairs booked without glasses. member: Eyecare plan discount in percent off the glasses price. extras: lens extras [label, price].
   offers: price or discount of each booking offer and its last day (until). areas: home visit zones with their five-digit ZIP codes, the days the optometrist visits, the travel fee and the store the visit is booked from.
   The booking forms list the same ZIP codes and weekdays in data-zip-days (from AREAS in the generator), which the server checks too. */
window.OPTIVANE_PRICES = {
  "currency": "USD",
  "jobs": {
    "single": {
      "label": "Single-vision glasses",
      "first": 149,
      "more": 75,
      "unit": [
        "pair",
        "pairs"
      ],
      "service": "frames"
    },
    "varifocal": {
      "label": "Varifocal glasses",
      "first": 329,
      "more": 165,
      "unit": [
        "pair",
        "pairs"
      ],
      "service": "varifocals"
    },
    "reading": {
      "label": "Reading or office glasses",
      "first": 119,
      "more": 60,
      "unit": [
        "pair",
        "pairs"
      ],
      "service": "frames"
    },
    "sun": {
      "label": "Prescription sunglasses",
      "first": 199,
      "more": 100,
      "unit": [
        "pair",
        "pairs"
      ],
      "service": "sports-eyewear"
    }
  },
  "maxUnits": 3,
  "diagnostic": 95,
  "visits": {
    "exam": 95,
    "kids": 75,
    "contacts": 85,
    "repair": 15,
    "dry-eye": 120
  },
  "member": 15,
  "extras": {
    "thin": [
      "Thinner 1.67 lenses",
      60
    ],
    "ar": [
      "Premium anti-reflective",
      40
    ],
    "blue": [
      "Blue light filter",
      35
    ],
    "photo": [
      "Light-reactive lenses",
      89
    ],
    "polar": [
      "Polarized tint (sunglasses)",
      45
    ],
    "scratch": [
      "Scratch protection plus",
      25
    ],
    "cover": [
      "Two-year breakage cover",
      39
    ],
    "case": [
      "Leather case and cloth",
      18
    ]
  },
  "offers": {
    "exam-49": {
      "price": 49,
      "until": "2027-02-28"
    },
    "varifocal-100": {
      "off": 100,
      "until": "2027-03-31"
    },
    "kids-free": {
      "price": 0,
      "until": ""
    }
  },
  "areas": {
    "downtown": {
      "name": "Downtown & LoDo",
      "zips": [
        "80202",
        "80204",
        "80205"
      ],
      "days": "Mon to Fri",
      "fee": 0,
      "store": "lodo"
    },
    "highlands": {
      "name": "Highlands & Sloan Lake",
      "zips": [
        "80211",
        "80212"
      ],
      "days": "Mon to Fri",
      "fee": 0,
      "store": "highlands"
    },
    "cherry-creek": {
      "name": "Cherry Creek & Congress Park",
      "zips": [
        "80206",
        "80209",
        "80218"
      ],
      "days": "Mon to Fri",
      "fee": 0,
      "store": "cherry-creek"
    },
    "wash-park": {
      "name": "Washington Park & Platt Park",
      "zips": [
        "80210",
        "80203"
      ],
      "days": "Tue and Thu",
      "fee": 0,
      "store": "cherry-creek"
    },
    "park-hill": {
      "name": "Park Hill & Central Park",
      "zips": [
        "80207",
        "80238"
      ],
      "days": "Wednesday",
      "fee": 0,
      "store": "lodo"
    },
    "lakewood": {
      "name": "Lakewood (travel fee $20)",
      "zips": [
        "80214",
        "80215",
        "80226"
      ],
      "days": "Mon and Wed",
      "fee": 20,
      "store": "highlands"
    },
    "boulder": {
      "name": "Boulder",
      "zips": [
        "80301",
        "80302",
        "80303",
        "80304"
      ],
      "days": "Tue and Fri",
      "fee": 0,
      "store": "boulder"
    },
    "aurora": {
      "name": "Aurora (travel fee $20)",
      "zips": [
        "80010",
        "80012"
      ],
      "days": "Thursday",
      "fee": 20,
      "store": "lodo"
    }
  }
};
