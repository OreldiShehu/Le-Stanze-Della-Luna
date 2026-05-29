/* =========================================================
   site-data.js — Le Stanze Della Luna
   All editable content. Manage it in admin.html, click "Export",
   and replace this file on your host to publish changes.
   ========================================================= */
window.SITE_DATA = {
  "settings": {
    "defaultLang": "en",
    "baseCurrency": "EUR",
    "currencies": ["EUR", "ALL", "USD"],
    "rates": { "EUR": 1, "ALL": 97.5, "USD": 1.08 },
    "discount": {
      "enabled": true,
      "text": "Book direct and save 10% — best price guaranteed",
      "code": "DIRECT10"
    }
  },
  "contact": {
    "phoneDisplay": "+355 69 000 0000",
    "phoneLink": "+355690000000",
    "email": "stay@lestanzedellaluna.al",
    "whatsapp": "355690000000",
    "address": "Valias, near Tirana Airport, Albania"
  },
  "social": {
    "instagram": "#",
    "facebook": "#",
    "booking": "https://www.booking.com/hotel/al/le-stanze-della-luna.html",
    "airbnb": "#"
  },
  "rooms": [
    {
      "id": "r1",
      "name": "Luna Standard",
      "bed": "Queen bed",
      "guests": 2,
      "size": "22m²",
      "price": 59,
      "stars": 5,
      "amenities": ["Free WiFi", "Smart TV", "A/C", "Breakfast"],
      "image": "/images/room-standard.jpg",
      "unavailable": []
    },
    {
      "id": "r2",
      "name": "Crescent Deluxe",
      "bed": "King bed",
      "guests": 3,
      "size": "30m²",
      "price": 89,
      "stars": 5,
      "amenities": ["Garden View", "Smart TV", "A/C", "Mini-bar"],
      "image": "/images/room-deluxe.jpg",
      "unavailable": []
    },
    {
      "id": "r3",
      "name": "Full Moon Suite",
      "bed": "King bed",
      "guests": 4,
      "size": "45m²",
      "price": 139,
      "stars": 5,
      "amenities": ["Private Jacuzzi", "Terrace", "Smart TV", "Breakfast"],
      "image": "/images/suite-bathroom.jpg",
      "unavailable": []
    }
  ]
};
