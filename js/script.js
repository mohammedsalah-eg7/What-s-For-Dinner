var RECIPES = [
  {
    id: "shrimp-scampi",
    title: "Shrimp Scampi",
    desc: "Garlicky shrimp in white wine butter sauce",
    difficulty: "Easy",
    category: "Seafood",
    rating: 4.8,
    reviews: 356,
    prep: 10,
    cook: 15,
    servings: 2,
    image: "images/pad-thai.jpg",
    ingredients: [
      "450g large shrimp, peeled and deveined",
      "4 tablespoons butter",
      "4 cloves garlic, minced",
      "1/3 cup dry white wine",
      "2 tablespoons fresh lemon juice",
      "1/4 teaspoon red pepper flakes",
      "2 tablespoons chopped parsley",
      "Salt and black pepper to taste",
      "Cooked linguine or pasta, for serving"
    ],
    instructions: [
      "Cook pasta in salted boiling water until al dente, then reserve a little pasta water.",
      "Melt 2 tablespoons of butter in a large skillet over medium heat. Add garlic and red pepper flakes.",
      "Add shrimp, season with salt and pepper, and cook for 1-2 minutes per side until pink.",
      "Pour in the white wine and lemon juice. Simmer for 2 minutes.",
      "Stir in the remaining butter and parsley. Toss pasta in the sauce and serve immediately."
    ],
    nutrition: { calories: 520, protein: 36, carbs: 54, fat: 18, fiber: 3, sodium: 620 },
    tips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste"
    ]
  },
  {
    id: "thai-green-curry",
    title: "Thai Green Curry",
    desc: "Vibrant and aromatic curry with vegetables and coconut milk",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.7,
    reviews: 312,
    prep: 15,
    cook: 25,
    servings: 4,
    image: "images/thai-green-curry.jpg",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add diced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened."
    ],
    nutrition: { calories: 420, protein: 28, carbs: 18, fat: 26, fiber: 5, sugar: 8 },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce"
    ]
  },
  {
    id: "bbq-pulled-pork",
    title: "BBQ Pulled Pork",
    desc: "Slow-cooked tender pork in smoky barbecue sauce",
    difficulty: "Easy",
    category: "American",
    rating: 4.7,
    reviews: 412,
    prep: 15,
    cook: 240,
    servings: 4,
    image: "images/bbq-pulled-pork.jpg",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder and brown sugar, then rub it all over the pork shoulder.",
      "Place the pork in a slow cooker and pour in the apple cider vinegar.",
      "Cook on low for 8 hours (or 4 hours in the oven at 160°C) until it falls apart.",
      "Shred the meat with two forks and stir through the BBQ sauce.",
      "Pile into toasted buns and top with coleslaw."
    ],
    nutrition: { calories: 560, protein: 42, carbs: 38, fat: 26, fiber: 2, sugar: 22 },
    tips: [
      "Let the meat rest 15 minutes before shredding to keep it juicy",
      "Toast the buns with butter so they don't go soggy",
      "Reduce the cooking liquid and stir it back in for extra flavor",
      "Leftovers freeze beautifully for up to 3 months"
    ]
  },
  {
    id: "pad-thai",
    title: "Pad Thai",
    desc: "Popular Thai stir-fried noodles with shrimp and peanuts",
    difficulty: "Intermediate",
    category: "Asian",
    rating: 4.8,
    reviews: 445,
    prep: 20,
    cook: 15,
    servings: 2,
    image: "images/pad-thai.jpg",
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak the rice noodles in warm water for 20 minutes, then drain.",
      "Whisk tamarind paste, fish sauce and palm sugar to make the sauce.",
      "Stir-fry shrimp in a hot wok until pink, then push to the side and scramble the eggs.",
      "Add noodles and sauce, tossing for 2–3 minutes until absorbed.",
      "Fold in bean sprouts and serve topped with peanuts, lime and cilantro."
    ],
    nutrition: { calories: 480, protein: 26, carbs: 62, fat: 14, fiber: 4, sugar: 12 },
    tips: [
      "Use a very hot wok and cook in small batches",
      "Don't over-soak the noodles — they keep cooking in the wok",
      "Squeeze fresh lime at the table for brightness",
      "Swap shrimp for tofu to make it vegetarian"
    ]
  },
  {
    id: "honey-garlic-salmon",
    title: "Honey Garlic Salmon",
    desc: "Pan-seared salmon with a sweet and savory glaze",
    difficulty: "Easy",
    category: "Seafood",
    rating: 4.9,
    reviews: 187,
    prep: 10,
    cook: 15,
    servings: 2,
    image: "images/honey-garlic-salmon.jpg",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Whisk honey, soy sauce, garlic and ginger in a small bowl.",
      "Pat the salmon dry and sear in olive oil, skin-side down, for 4 minutes.",
      "Flip the fillets and cook another 3 minutes.",
      "Pour in the glaze and spoon it over the fish until it thickens, about 2 minutes.",
      "Garnish with sesame seeds and green onions."
    ],
    nutrition: { calories: 390, protein: 34, carbs: 24, fat: 17, fiber: 0, sugar: 22 },
    tips: [
      "Pat the salmon completely dry for a crisp sear",
      "Keep the heat medium once the glaze goes in — honey burns fast",
      "Serve over rice or with steamed greens",
      "Salmon is done at 63°C / 145°F"
    ]
  },
  {
    id: "caesar-salad",
    title: "Caesar Salad",
    desc: "Classic salad with crispy romaine and creamy dressing",
    difficulty: "Easy",
    category: "Mediterranean",
    rating: 4.4,
    reviews: 198,
    prep: 15,
    cook: 0,
    servings: 2,
    image: "images/caesar-salad.jpg",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry the romaine, then tear it into bite-size pieces.",
      "Toss the lettuce with Caesar dressing until evenly coated.",
      "Add croutons and half of the parmesan and toss gently.",
      "Top with the remaining parmesan, anchovies and plenty of black pepper.",
      "Serve immediately with lemon wedges."
    ],
    nutrition: { calories: 310, protein: 12, carbs: 16, fat: 22, fiber: 3, sugar: 3 },
    tips: [
      "Dry the lettuce well so the dressing clings",
      "Make homemade croutons with day-old bread",
      "Dress the salad right before serving to keep it crisp",
      "Add grilled chicken to make it a full meal"
    ]
  },
  {
    id: "chicken-tikka-masala",
    title: "Chicken Tikka Masala",
    desc: "Rich and creamy Indian curry with tender chicken pieces",
    difficulty: "Intermediate",
    category: "Indian",
    rating: 4.7,
    reviews: 389,
    prep: 20,
    cook: 30,
    servings: 4,
    image: "images/chicken-tikka-masala.jpg",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate the chicken in yogurt and half of the masala paste for at least 30 minutes.",
      "Sear the chicken in a hot pan until browned, then set aside.",
      "Sauté onion, garlic and ginger, then add the remaining paste and tomatoes.",
      "Simmer 10 minutes, stir in coconut cream and return the chicken to the pan.",
      "Cook 10 more minutes and finish with fresh cilantro."
    ],
    nutrition: { calories: 480, protein: 38, carbs: 20, fat: 28, fiber: 4, sugar: 9 },
    tips: [
      "The longer the marinade, the more tender the chicken",
      "Blend the sauce for a restaurant-smooth texture",
      "Serve with basmati rice or warm naan",
      "A pinch of garam masala at the end lifts the flavor"
    ]
  }
];

function $(selector) {
  return document.querySelector(selector);
}

var current = RECIPES[0];
var activeTab = "ingredients";

function showRecipe(r) {
  current = r;

  $("#recipe-img").src = r.image;
  $("#recipe-img").alt = r.title;
  $("#rating").textContent = r.rating;
  $("#reviews").textContent = "(" + r.reviews + " reviews)";
  $("#prep").textContent = r.prep + " min";
  $("#cook").textContent = r.cook + " min";
  $("#servings").textContent = r.servings + " people";
  $("#title").textContent = r.title;
  $("#desc").textContent = r.desc;
  $("#tag-diff").textContent = r.difficulty;
  $("#tag-diff").className = "badge tag diff-" + r.difficulty;
  $("#tag-cat").textContent = r.category;
  $("#warning").hidden = r.prep + r.cook <= 45;

  showTab();
}

function showTab() {
  var panel = $("#panel");

  if (activeTab === "ingredients") {
    showIngredients(panel);
  } else if (activeTab === "instructions") {
    showInstructions(panel);
  } else if (activeTab === "nutrition") {
    showNutrition(panel);
  } else {
    showTips(panel);
  }
}

function showIngredients(panel) {
  var html = "";
  for (var i = 0; i < current.ingredients.length; i++) {
    html += '<li><span class="num">' + (i + 1) + "</span>" + current.ingredients[i] + "</li>";
  }
  panel.innerHTML = '<ul class="ingredients">' + html + "</ul>";
}

function showInstructions(panel) {
  var html = "";
  for (var i = 0; i < current.instructions.length; i++) {
    html += '<li><span class="num">' + (i + 1) + "</span><span>" + current.instructions[i] + "</span></li>";
  }
  panel.innerHTML = '<ol class="steps">' + html + "</ol>";
}

function nutriBox(icon, label, value, color) {
  return (
    '<div class="nutri-box">' +
    '<span class="nutri-icon ' + color + '"><i class="fa-solid ' + icon + '"></i></span>' +
    '<span class="nutri-label">' + label + "</span>" +
    "<strong>" + value + "</strong>" +
    "</div>"
  );
}

function showNutrition(panel) {
  var n = current.nutrition;
  var html =
    nutriBox("fa-fire", "Calories", n.calories + " kcal", "orange") +
    nutriBox("fa-dumbbell", "Protein", n.protein + "g", "blue") +
    nutriBox("fa-wheat-awn", "Carbohydrates", n.carbs + "g", "yellow") +
    nutriBox("fa-droplet", "Fat", n.fat + "g", "red") +
    nutriBox("fa-seedling", "Fiber", n.fiber + "g", "green") +
    nutriBox("fa-cube", "Sodium", (n.sodium || 0) + "mg", "pink");

  panel.innerHTML =
    '<div class="nutri-grid">' + html + "</div>" +
    '<small class="text-secondary">Approximate values per serving.</small>';
}

function showTips(panel) {
  var html = "";
  for (var i = 0; i < current.tips.length; i++) {
    html += '<li><i class="fa-solid fa-circle-check"></i><span>' + current.tips[i] + "</span></li>";
  }
  panel.innerHTML = '<ul class="tips">' + html + "</ul>";
}

function setTab(name) {
  activeTab = name;

  var tabs = document.querySelectorAll("#tabs .nav-link");
  for (var i = 0; i < tabs.length; i++) {
    var on = tabs[i].getAttribute("data-tab") === name;
    tabs[i].classList.toggle("active", on);
    tabs[i].setAttribute("aria-selected", on);
  }

  showTab();
}

var tabs = document.querySelectorAll("#tabs .nav-link");
for (var i = 0; i < tabs.length; i++) {
  tabs[i].addEventListener("click", function () {
    setTab(this.getAttribute("data-tab"));
  });
}

$("#btn-next").addEventListener("click", function () {
  var next;
  do {
    next = RECIPES[Math.floor(Math.random() * RECIPES.length)];
  } while (next === current);

  setTab("ingredients");
  showRecipe(next);
  $(".recipe-scroll").scrollTop = 0;
});

showRecipe(current);
