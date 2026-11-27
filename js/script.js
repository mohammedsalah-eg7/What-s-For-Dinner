var RECIPES = [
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
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add diced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
    ],
    nutrition: {
      calories: 420,
      protein: 28,
      carbs: 18,
      fat: 26,
      fiber: 5,
      sugar: 8,
    },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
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
      "Coleslaw for serving",
    ],
    instructions: [
      "Mix paprika, garlic powder and brown sugar, then rub it all over the pork shoulder.",
      "Place the pork in a slow cooker and pour in the apple cider vinegar.",
      "Cook on low for 8 hours (or 4 hours in the oven at 160°C) until it falls apart.",
      "Shred the meat with two forks and stir through the BBQ sauce.",
      "Pile into toasted buns and top with coleslaw.",
    ],
    nutrition: {
      calories: 560,
      protein: 42,
      carbs: 38,
      fat: 26,
      fiber: 2,
      sugar: 22,
    },
    tips: [
      "Let the meat rest 15 minutes before shredding to keep it juicy",
      "Toast the buns with butter so they don't go soggy",
      "Reduce the cooking liquid and stir it back in for extra flavor",
      "Leftovers freeze beautifully for up to 3 months",
    ],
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
      "Lime wedges and cilantro",
    ],
    instructions: [
      "Soak the rice noodles in warm water for 20 minutes, then drain.",
      "Whisk tamarind paste, fish sauce and palm sugar to make the sauce.",
      "Stir-fry shrimp in a hot wok until pink, then push to the side and scramble the eggs.",
      "Add noodles and sauce, tossing for 2–3 minutes until absorbed.",
      "Fold in bean sprouts and serve topped with peanuts, lime and cilantro.",
    ],
    nutrition: {
      calories: 480,
      protein: 26,
      carbs: 62,
      fat: 14,
      fiber: 4,
      sugar: 12,
    },
    tips: [
      "Use a very hot wok and cook in small batches",
      "Don't over-soak the noodles — they keep cooking in the wok",
      "Squeeze fresh lime at the table for brightness",
      "Swap shrimp for tofu to make it vegetarian",
    ],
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
      "Green onions, sliced",
    ],
    instructions: [
      "Whisk honey, soy sauce, garlic and ginger in a small bowl.",
      "Pat the salmon dry and sear in olive oil, skin-side down, for 4 minutes.",
      "Flip the fillets and cook another 3 minutes.",
      "Pour in the glaze and spoon it over the fish until it thickens, about 2 minutes.",
      "Garnish with sesame seeds and green onions.",
    ],
    nutrition: {
      calories: 390,
      protein: 34,
      carbs: 24,
      fat: 17,
      fiber: 0,
      sugar: 22,
    },
    tips: [
      "Pat the salmon completely dry for a crisp sear",
      "Keep the heat medium once the glaze goes in — honey burns fast",
      "Serve over rice or with steamed greens",
      "Salmon is done at 63°C / 145°F",
    ],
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
      "Black pepper",
    ],
    instructions: [
      "Wash and dry the romaine, then tear it into bite-size pieces.",
      "Toss the lettuce with Caesar dressing until evenly coated.",
      "Add croutons and half of the parmesan and toss gently.",
      "Top with the remaining parmesan, anchovies and plenty of black pepper.",
      "Serve immediately with lemon wedges.",
    ],
    nutrition: {
      calories: 310,
      protein: 12,
      carbs: 16,
      fat: 22,
      fiber: 3,
      sugar: 3,
    },
    tips: [
      "Dry the lettuce well so the dressing clings",
      "Make homemade croutons with day-old bread",
      "Dress the salad right before serving to keep it crisp",
      "Add grilled chicken to make it a full meal",
    ],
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
      "Fresh cilantro for garnish",
    ],
    instructions: [
      "Marinate the chicken in yogurt and half of the masala paste for at least 30 minutes.",
      "Sear the chicken in a hot pan until browned, then set aside.",
      "Sauté onion, garlic and ginger, then add the remaining paste and tomatoes.",
      "Simmer 10 minutes, stir in coconut cream and return the chicken to the pan.",
      "Cook 10 more minutes and finish with fresh cilantro.",
    ],
    nutrition: {
      calories: 480,
      protein: 38,
      carbs: 20,
      fat: 28,
      fiber: 4,
      sugar: 9,
    },
    tips: [
      "The longer the marinade, the more tender the chicken",
      "Blend the sauce for a restaurant-smooth texture",
      "Serve with basmati rice or warm naan",
      "A pinch of garam masala at the end lifts the flavor",
    ],
  },
];

function $(s) {
  return document.querySelector(s);
}

var store = {
  get: function (k, d) {
    try {
      var item = localStorage.getItem(k);
      return item !== null ? JSON.parse(item) : d;
    } catch (e) {
      return d;
    }
  },
  set: function (k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  },
};

var current = RECIPES[0];
var activeTab = "ingredients";
var saved = store.get("wfd:saved", []);
var history = store.get("wfd:history", []);
var settings = store.get("wfd:settings", { warning: true });

function renderRecipe(r) {
  $("#recipe-img").src = r.image;
  $("#recipe-img").alt = r.title;
  $("#rating").textContent = r.rating;
  $("#reviews").textContent = "(" + r.reviews + " reviews)";
  $("#prep").textContent = r.prep + " min";
  $("#cook").textContent = r.cook + " min";
  $("#servings").textContent = r.servings + " people";
  $("#title").textContent = r.title;
  $("#desc").textContent = r.desc;

  var diff = $("#tag-diff");
  diff.textContent = r.difficulty;
  diff.className = "badge tag diff-" + r.difficulty;
  $("#tag-cat").textContent = r.category;

  $("#warning").hidden = !(settings.warning && r.prep + r.cook > 45);

  updateBookmark();
  renderPanel();
}

function renderPanel() {
  var r = current,
    p = $("#panel");
  p.style.animation = "none";
  p.offsetHeight;
  p.style.animation = "";

  if (activeTab === "ingredients") {
    var listHtml = "";
    for (var i = 0; i < r.ingredients.length; i++) {
      listHtml =
        listHtml +
        '<li><span class="num">' +
        (i + 1) +
        "</span>" +
        r.ingredients[i] +
        "</li>";
    }
    p.innerHTML = '<ul class="ingredients">' + listHtml + "</ul>";
    var lis = p.querySelectorAll("li");
    for (var j = 0; j < lis.length; j++) {
      lis[j].addEventListener("click", function () {
        this.classList.toggle("done");
      });
    }
  }

  if (activeTab === "instructions") {
    var stepsHtml = "";
    for (var k = 0; k < r.instructions.length; k++) {
      stepsHtml =
        stepsHtml +
        '<li><span class="num">' +
        (k + 1) +
        "</span><span>" +
        r.instructions[k] +
        "</span></li>";
    }
    p.innerHTML = '<ol class="steps">' + stepsHtml + "</ol>";
  }

  if (activeTab === "nutrition") {
    var n = r.nutrition;
    var rows = [
      ["Protein", n.protein, 60],
      ["Carbs", n.carbs, 100],
      ["Fat", n.fat, 50],
      ["Fiber", n.fiber, 15],
      ["Sugar", n.sugar, 40],
    ];
    var rowsHtml = "";
    for (var m = 0; m < rows.length; m++) {
      var row = rows[m];
      var l = row[0],
        v = row[1],
        max = row[2];
      var percentage = Math.min(100, (v / max) * 100);
      rowsHtml =
        rowsHtml +
        '<div class="bar-row"><span>' +
        l +
        "</span>" +
        '<div class="progress"><div class="progress-bar" data-w="' +
        percentage +
        '"></div></div><b>' +
        v +
        "g</b></div>";
    }
    p.innerHTML =
      '<div class="nutri">' +
      '<div class="nutri-top">' +
      '<div class="nutri-box"><strong>' +
      n.calories +
      "</strong><span>Calories</span></div>" +
      '<div class="nutri-box"><strong>' +
      n.protein +
      "g</strong><span>Protein</span></div>" +
      '<div class="nutri-box"><strong>' +
      n.carbs +
      "g</strong><span>Carbs</span></div>" +
      '<div class="nutri-box"><strong>' +
      n.fat +
      "g</strong><span>Fat</span></div>" +
      "</div>" +
      rowsHtml +
      '<small class="text-secondary">Approximate values per serving.</small>' +
      "</div>";

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        var bars = p.querySelectorAll(".progress-bar");
        for (var b = 0; b < bars.length; b++) {
          bars[b].style.width = bars[b].getAttribute("data-w") + "%";
        }
      });
    });
  }

  if (activeTab === "tips") {
    var tipsHtml = "";
    for (var tIdx = 0; tIdx < r.tips.length; tIdx++) {
      tipsHtml =
        tipsHtml +
        '<li><i class="fa-solid fa-circle-check"></i><span>' +
        r.tips[tIdx] +
        "</span></li>";
    }
    p.innerHTML = '<ul class="tips">' + tipsHtml + "</ul>";
  }
}

function setTab(name) {
  activeTab = name;
  var tabs = document.querySelectorAll("#tabs .nav-link");
  for (var i = 0; i < tabs.length; i++) {
    var t = tabs[i];
    var on = t.getAttribute("data-tab") === name;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on);
  }
  renderPanel();
}

var tabBtns = document.querySelectorAll("#tabs .nav-link");
for (var i = 0; i < tabBtns.length; i++) {
  (function (btn) {
    btn.addEventListener("click", function () {
      setTab(btn.getAttribute("data-tab"));
    });
  })(tabBtns[i]);
}

function showRecipe(r, options) {
  var opts = options || {};
  var animate = opts.animate !== undefined ? opts.animate : true;
  var addToHistory = opts.addToHistory !== undefined ? opts.addToHistory : true;

  var card = $("#recipe-card");
  var apply = function () {
    current = r;
    renderRecipe(r);
    if (addToHistory) {
      var newHistory = [r.id];
      for (var i = 0; i < history.length; i++) {
        if (history[i] !== r.id) {
          newHistory.push(history[i]);
        }
      }
      history = newHistory.slice(0, 12);
      store.set("wfd:history", history);
    }
    card.classList.remove("switching");
    card.querySelector(".recipe-scroll").scrollTop = 0;
  };

  if (!animate) return apply();
  card.classList.add("switching");
  setTimeout(apply, 280);
}

$("#btn-next").addEventListener("click", function (e) {
  var btn = e.currentTarget;
  btn.classList.remove("spin");
  btn.offsetHeight;
  btn.classList.add("spin");
  var next;
  do {
    next = RECIPES[Math.floor(Math.random() * RECIPES.length)];
  } while (next.id === current.id);
  setTab("ingredients");
  showRecipe(next);
});

function updateBookmark() {
  $("#btn-bookmark").setAttribute(
    "aria-pressed",
    saved.indexOf(current.id) >= 0,
  );
  var c = $("#saved-count");
  c.hidden = saved.length === 0;
  c.textContent = saved.length;
}

$("#btn-bookmark").addEventListener("click", function () {
  var i = saved.indexOf(current.id);
  if (i >= 0) {
    saved.splice(i, 1);
    toast("Removed from saved");
  } else {
    saved.push(current.id);
    toast("Recipe saved ✓");
  }
  store.set("wfd:saved", saved);
  updateBookmark();
});

$("#btn-share").addEventListener("click", function () {
  var text = current.title + " — " + current.desc;
  if (navigator.share) {
    navigator
      .share({ title: current.title, text: text, url: location.href })
      .catch(function () {});
    return;
  }
  navigator.clipboard
    .writeText(text + "\n" + location.href)
    .then(function () {
      toast("Link copied to clipboard");
    })
    .catch(function () {
      toast("Couldn't share this recipe");
    });
});

var toastTimer;
function toast(msg) {
  var t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () {
    t.classList.remove("show");
  }, 2000);
}

var drawerEl = $("#drawer");
var BsDrawer = null;
import("./vendor/bootstrap.bundle.min.js")
  .then(function (m) {
    BsDrawer = m.Drawer;
  })
  .catch(function () {});

var drawer = {
  show: function () {
    if (BsDrawer) {
      BsDrawer.getOrCreateInstance(drawerEl).show();
    } else {
      drawerEl.showModal();
    }
  },
  hide: function () {
    if (BsDrawer) {
      BsDrawer.getOrCreateInstance(drawerEl).hide();
    } else {
      drawerEl.close();
    }
  },
};

function openDrawer(title, html) {
  $("#drawer-title").textContent = title;
  $("#drawer-body").innerHTML = html;
  drawer.show();
}

function closeDrawer() {
  drawer.hide();
}

function listHTML(ids, emptyMsg) {
  var items = [];
  for (var i = 0; i < ids.length; i++) {
    var id = ids[i];
    var found = null;
    for (var j = 0; j < RECIPES.length; j++) {
      if (RECIPES[j].id === id) {
        found = RECIPES[j];
        break;
      }
    }
    if (found) {
      items.push(found);
    }
  }

  if (items.length === 0) {
    return '<p class="empty">' + emptyMsg + "</p>";
  }

  var html = "";
  for (var k = 0; k < items.length; k++) {
    var r = items[k];
    html =
      html +
      '<button class="list-item" data-id="' +
      r.id +
      '">' +
      '<img src="' +
      r.image +
      '" alt="" />' +
      "<div><strong>" +
      r.title +
      "</strong><span>" +
      r.category +
      " · " +
      (r.prep + r.cook) +
      " min</span></div>" +
      "</button>";
  }
  return html;
}

function bindList() {
  var listItems = document.querySelectorAll(".list-item");
  for (var i = 0; i < listItems.length; i++) {
    (function (b) {
      b.addEventListener("click", function () {
        closeDrawer();
        setTab("ingredients");
        var targetId = b.getAttribute("data-id");
        var foundRecipe = null;
        for (var j = 0; j < RECIPES.length; j++) {
          if (RECIPES[j].id === targetId) {
            foundRecipe = RECIPES[j];
            break;
          }
        }
        if (foundRecipe) {
          showRecipe(foundRecipe);
        }
      });
    })(listItems[i]);
  }
}

$("#btn-saved").addEventListener("click", function () {
  openDrawer(
    "Saved recipes",
    listHTML(saved, "No saved recipes yet.<br>Tap the bookmark on a recipe."),
  );
  bindList();
});

$("#btn-history").addEventListener("click", function () {
  var historyContent = listHTML(history, "Nothing here yet.");
  if (history.length > 0) {
    historyContent =
      historyContent +
      '<button class="clear-btn" id="clear-history">Clear history</button>';
  }
  openDrawer("History", historyContent);
  bindList();
  var c = $("#clear-history");
  if (c) {
    c.addEventListener("click", function () {
      history = [];
      store.set("wfd:history", history);
      closeDrawer();
      toast("History cleared");
    });
  }
});

$("#btn-settings").addEventListener("click", function () {
  openDrawer(
    "Settings",
    '<div class="setting"><label for="sw-warning">Show long-prep warning</label>' +
      '<span class="switch"><input type="checkbox" id="sw-warning"' +
      (settings.warning ? " checked" : "") +
      " /></span></div>",
  );
  $("#sw-warning").addEventListener("change", function (e) {
    settings.warning = e.currentTarget.checked;
    store.set("wfd:settings", settings);
    $("#warning").hidden = !(
      settings.warning && current.prep + current.cook > 45
    );
  });
});

/* ---------------- Init ---------------- */
showRecipe(current, { animate: false });