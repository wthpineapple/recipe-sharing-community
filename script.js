// script.js - Recipe Sharing Community

const RECIPES_KEY = "rsc_recipes";
const REQUESTS_KEY = "rsc_requests";
const USERS_KEY = "rsc_users";
const CURRENT_USER_KEY = "rsc_currentUser";
const EDIT_ID_KEY = "rsc_editRecipeId";

const defaultRecipes = [
  {
    id: 1,
    title: "Masala Omelette Toast",
    category: "breakfast",
    status: "approved",
    prepTime: 15,
    author: "Simran Kaur",
    imageLabel: "Photo: masala omelette",
    imageUrl: "masala-omelette.jpg",
    description: "Fluffy eggs with onion, green chilli and coriander, served on buttered toast.",
    ingredients: "2 eggs\n1 small onion, finely chopped\n1 green chilli, chopped\n2 tbsp fresh coriander\n2 slices bread\n1 tbsp butter\nSalt and pepper to taste",
    instructions: "1. Beat the eggs with onion, green chilli, coriander, salt, and pepper.\n2. Heat butter in a pan and pour in the egg mixture.\n3. Cook until fluffy and golden on both sides.\n4. Toast the bread with butter and serve the omelette on top."
  },
  {
    id: 2,
    title: "Punjabi Rajma Chawal",
    category: "main-course",
    status: "approved",
    prepTime: 50,
    author: "Harpreet Singh",
    imageLabel: "Photo: rajma chawal",
    imageUrl: "rajma-chawal.jpg",
    description: "Slow-cooked kidney beans in a thick tomato gravy, served over steamed rice.",
    ingredients: "1 cup red kidney beans (rajma), soaked overnight\n2 onions, finely chopped\n3 tomatoes, pureed\n1 tbsp ginger-garlic paste\n1 tsp cumin seeds\n1 tsp garam masala\n2 cups steamed basmati rice",
    instructions: "1. Pressure cook soaked rajma with salt until soft.\n2. Heat oil, add cumin seeds, and saute onions until golden.\n3. Add ginger-garlic paste, tomato puree, and spices; cook until oil separates.\n4. Add cooked rajma with water and simmer 15 minutes. Serve hot over steamed rice."
  },
  {
    id: 3,
    title: "Gajar Halwa",
    category: "dessert",
    status: "pending",
    prepTime: 40,
    author: "Anjali Verma",
    imageLabel: "Photo: gajar halwa",
    imageUrl: "gajar-halwa.jpg",
    description: "Grated carrots cooked in milk and ghee, finished with cardamom and almonds.",
    ingredients: "500g red carrots, grated\n2 cups full-cream milk\n3 tbsp ghee\n1/2 cup sugar\n1/2 tsp cardamom powder\n2 tbsp sliced almonds and cashews",
    instructions: "1. Saute grated carrots in ghee for 5 minutes.\n2. Pour in the milk and cook on medium heat until the milk reduces completely.\n3. Stir in sugar and cardamom powder, cooking until glossy.\n4. Garnish with roasted almonds and cashews before serving."
  },
  {
    id: 4,
    title: "Paneer Tikka Bites",
    category: "snacks",
    status: "approved",
    prepTime: 25,
    author: "Rohan Mehta",
    imageLabel: "Photo: paneer tikka",
    imageUrl: "paneer-tikka.jpg",
    description: "Paneer cubes marinated in spiced yogurt and pan-grilled until golden.",
    ingredients: "250g paneer, cubed\n1/2 cup thick yogurt\n1 tsp Kashmiri red chilli powder\n1/2 tsp turmeric\n1 tsp chaat masala\n1 bell pepper and 1 onion, cubed\n1 tbsp oil",
    instructions: "1. Mix yogurt with chilli powder, turmeric, chaat masala, and salt.\n2. Coat paneer, bell pepper, and onion cubes in the marinade and rest 15 minutes.\n3. Pan-grill on medium heat with oil until charred and golden on all sides.\n4. Sprinkle chaat masala and serve with mint chutney."
  },
  {
    id: 5,
    title: "Aloo Paratha with Curd",
    category: "breakfast",
    status: "pending",
    prepTime: 30,
    author: "Gurleen Kaur",
    imageLabel: "Photo: aloo paratha",
    imageUrl: "aloo-paratha.jpg",
    description: "Whole wheat flatbread stuffed with spiced mashed potato, cooked on a hot tawa.",
    ingredients: "2 cups whole wheat flour\n3 boiled potatoes, mashed\n1 green chilli, finely chopped\n1/2 tsp roasted cumin powder\nFresh coriander leaves\nGhee or butter for cooking\n1 cup plain curd",
    instructions: "1. Knead whole wheat flour with water into a soft dough.\n2. Mix mashed potatoes with green chilli, cumin powder, coriander, and salt.\n3. Stuff a portion of filling into a dough ball and roll out gently.\n4. Cook on a hot tawa with ghee until crisp and golden. Serve with curd."
  },
  {
    id: 6,
    title: "One-Pot Veg Pulao",
    category: "main-course",
    status: "approved",
    prepTime: 35,
    author: "Aman Gill",
    imageLabel: "Photo: veg pulao",
    imageUrl: "veg-pulao.jpg",
    description: "Basmati rice cooked with peas, carrots and whole spices in a single pan.",
    ingredients: "1.5 cups basmati rice, soaked 20 minutes\n1/2 cup green peas\n1 carrot, diced\n1 onion, sliced\n2 bay leaves, 4 cloves, 1 cinnamon stick\n3 cups water\n2 tbsp ghee",
    instructions: "1. Heat ghee in a deep pan and temper bay leaves, cloves, and cinnamon.\n2. Saute sliced onions until translucent, then add carrots and peas.\n3. Drain and add soaked rice, stirring gently for 2 minutes.\n4. Pour in water and salt, cover, and simmer 12-15 minutes until fluffy."
  }
];

const defaultRequests = [
  { id: 101, title: "Gajar Halwa (new recipe)", submittedBy: "Anjali Verma", role: "Member", status: "pending", recipeId: 3 },
  { id: 102, title: "Aloo Paratha with Curd (new recipe)", submittedBy: "Gurleen Kaur", role: "Member", status: "pending", recipeId: 5 },
  { id: 103, title: "Rajma Chawal (edit request)", submittedBy: "Harpreet Singh", role: "Staff", status: "approved", recipeId: 2 },
  { id: 104, title: "Chocolate Mug Cake (new recipe)", submittedBy: "Rohan Mehta", role: "Member", status: "revision", recipeId: null },
  { id: 105, title: "Delete request: Veg Pulao", submittedBy: "Aman Gill", role: "Member", status: "pending", recipeId: 6 }
];

// LocalStorage helpers
function loadData(key, fallback) {
  const saved = localStorage.getItem(key);
  if (!saved) {
    return fallback;
  }
  try {
    return JSON.parse(saved);
  } catch (err) {
    return fallback;
  }
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

// Seed default data on first visit
function initStorage() {
  const savedRecipes = loadData(RECIPES_KEY, null);
  if (!savedRecipes) {
    saveData(RECIPES_KEY, defaultRecipes);
  } else {
    let needsSave = false;
    savedRecipes.forEach(function (item) {
      const match = defaultRecipes.find(function (d) {
        return d.id === item.id;
      });
      if (match && !item.imageUrl) {
        item.imageUrl = match.imageUrl;
        needsSave = true;
      }
    });
    if (needsSave) {
      saveData(RECIPES_KEY, savedRecipes);
    }
  }
  if (!localStorage.getItem(REQUESTS_KEY)) {
    saveData(REQUESTS_KEY, defaultRequests);
  }
  if (!localStorage.getItem(USERS_KEY)) {
    saveData(USERS_KEY, []);
  }
}

function formatCategory(category) {
  const names = {
    "breakfast": "Breakfast",
    "main-course": "Main Course",
    "dessert": "Dessert",
    "snacks": "Snacks"
  };
  return names[category] || category;
}

function formatStatus(status) {
  const names = {
    "approved": "Approved",
    "pending": "Pending",
    "revision": "Revision Needed"
  };
  return names[status] || "Pending";
}

// Show logged-in user name and logout link in the navbar
function updateNavbar() {
  const navLogin = document.getElementById("navLogin");
  if (!navLogin) {
    return;
  }

  const user = loadData(CURRENT_USER_KEY, null);
  if (user) {
    navLogin.textContent = user.fullName + " (Logout)";
    navLogin.href = "#";
    navLogin.addEventListener("click", function (event) {
      event.preventDefault();
      localStorage.removeItem(CURRENT_USER_KEY);
      window.location.href = "index.html";
    });
  }
}

// Home page: browse, search, filter, view, edit, delete
function setupIndexPage() {
  const recipeGrid = document.getElementById("recipeGrid");
  if (!recipeGrid) {
    return;
  }

  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const statusFilter = document.getElementById("statusFilter");
  const searchButton = document.getElementById("searchButton");
  const clearButton = document.getElementById("clearButton");

  function renderRecipes(list) {
    recipeGrid.innerHTML = "";

    if (list.length === 0) {
      recipeGrid.innerHTML = "<p>No recipes match your search or filter.</p>";
      return;
    }

    list.forEach(function (recipe) {
      const card = document.createElement("article");
      card.className = "recipe-card";
      card.id = "recipeCard" + recipe.id;
      card.setAttribute("data-category", recipe.category);
      card.setAttribute("data-status", recipe.status);

      const photoHtml = recipe.imageUrl
        ? `<img src="${recipe.imageUrl}" alt="${recipe.title}">`
        : (recipe.imageLabel || "Photo: " + recipe.title);

      card.innerHTML = `
        <div class="card-image">${photoHtml}</div>
        <div class="card-body">
          <div class="card-tags">
            <span class="tag">${formatCategory(recipe.category)}</span>
            <span class="badge ${recipe.status}">${formatStatus(recipe.status)}</span>
          </div>
          <h3>${recipe.title}</h3>
          <p class="card-desc">${recipe.description}</p>
          <div class="card-meta">
            <span>${recipe.prepTime} min</span>
            <span>By ${recipe.author}</span>
          </div>
          <div class="card-actions">
            <button type="button" class="btn btn-small" data-action="view" data-id="${recipe.id}">View</button>
            <button type="button" class="btn btn-small btn-outline" data-action="edit" data-id="${recipe.id}">Edit</button>
            <button type="button" class="btn btn-small btn-delete" data-action="delete" data-id="${recipe.id}">Delete</button>
          </div>
        </div>
      `;

      recipeGrid.appendChild(card);
    });
  }

  function applyFilters() {
    const recipes = loadData(RECIPES_KEY, []);
    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const status = statusFilter.value;

    const results = recipes.filter(function (recipe) {
      const matchesText =
        recipe.title.toLowerCase().includes(query) ||
        recipe.description.toLowerCase().includes(query) ||
        recipe.ingredients.toLowerCase().includes(query);

      const matchesCategory = category === "all" || recipe.category === category;
      const matchesStatus = status === "all" || recipe.status === status;

      return matchesText && matchesCategory && matchesStatus;
    });

    renderRecipes(results);
  }

  function openRecipeModal(recipe) {
    const existing = document.getElementById("recipeModalOverlay");
    if (existing) {
      existing.remove();
    }

    const overlay = document.createElement("div");
    overlay.id = "recipeModalOverlay";
    overlay.className = "modal-overlay";

    const items = recipe.ingredients
      .split("\n")
      .filter(function (line) {
        return line.trim() !== "";
      })
      .map(function (line) {
        return "<li>" + line + "</li>";
      })
      .join("");

    const imageHtml = recipe.imageUrl
      ? `<img src="${recipe.imageUrl}" alt="${recipe.title}" class="modal-image">`
      : "";

    overlay.innerHTML = `
      <div class="modal-box">
        ${imageHtml}
        <div class="modal-tags">
          <span class="tag">${formatCategory(recipe.category)}</span>
          <span class="badge ${recipe.status}">${formatStatus(recipe.status)}</span>
        </div>
        <h2>${recipe.title}</h2>
        <p class="modal-meta">Prep time: ${recipe.prepTime} min &bull; By ${recipe.author}</p>
        <h3>Ingredients</h3>
        <ul class="modal-ingredients">${items}</ul>
        <h3>Instructions</h3>
        <p class="modal-steps">${recipe.instructions}</p>
        <button type="button" class="btn" id="closeModalBtn">Close</button>
      </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("closeModalBtn").addEventListener("click", function () {
      overlay.remove();
    });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) {
        overlay.remove();
      }
    });
  }

  recipeGrid.addEventListener("click", function (event) {
    const button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }

    const action = button.getAttribute("data-action");
    const recipeId = Number(button.getAttribute("data-id"));
    const recipes = loadData(RECIPES_KEY, []);
    const recipe = recipes.find(function (item) {
      return item.id === recipeId;
    });

    if (!recipe) {
      return;
    }

    if (action === "view") {
      openRecipeModal(recipe);
    } else if (action === "edit") {
      localStorage.setItem(EDIT_ID_KEY, String(recipeId));
      window.location.href = "manage.html";
    } else if (action === "delete") {
      if (confirm('Are you sure you want to delete "' + recipe.title + '"?')) {
        const updated = recipes.filter(function (item) {
          return item.id !== recipeId;
        });
        saveData(RECIPES_KEY, updated);
        applyFilters();
      }
    }
  });

  searchButton.addEventListener("click", applyFilters);
  searchInput.addEventListener("input", applyFilters);
  categoryFilter.addEventListener("change", applyFilters);
  statusFilter.addEventListener("change", applyFilters);

  clearButton.addEventListener("click", function () {
    searchInput.value = "";
    categoryFilter.value = "all";
    statusFilter.value = "all";
    applyFilters();
  });

  applyFilters();
}

// Manage page: add/edit recipe form and staff request table
function setupManagePage() {
  const recipeForm = document.getElementById("recipeForm");
  const statusTableBody = document.getElementById("statusTableBody");
  if (!recipeForm || !statusTableBody) {
    return;
  }

  recipeForm.noValidate = true;

  const titleInput = document.getElementById("recipeTitle");
  const categoryInput = document.getElementById("recipeCategory");
  const prepTimeInput = document.getElementById("prepTime");
  const imageFileInput = document.getElementById("recipeImageFile");
  const imageUrlInput = document.getElementById("recipeImageUrl");
  const imagePreviewBox = document.getElementById("imagePreviewBox");
  const imagePreview = document.getElementById("imagePreview");
  const clearImageBtn = document.getElementById("clearImageBtn");
  const ingredientsInput = document.getElementById("ingredients");
  const instructionsInput = document.getElementById("instructions");
  const submitRecipeBtn = document.getElementById("submitRecipeBtn");
  const resetRecipeBtn = document.getElementById("resetRecipeBtn");

  const titleError = document.getElementById("titleError");
  const categoryError = document.getElementById("categoryError");
  const prepTimeError = document.getElementById("prepTimeError");
  const imageError = document.getElementById("imageError");
  const ingredientsError = document.getElementById("ingredientsError");
  const instructionsError = document.getElementById("instructionsError");

  const roleView = document.getElementById("roleView");
  const statusTable = document.getElementById("statusTable");

  let editingId = null;
  let uploadedImage = "";

  function setPreview(src) {
    if (src) {
      imagePreview.src = src;
      imagePreviewBox.classList.add("visible");
    } else {
      imagePreview.removeAttribute("src");
      imagePreviewBox.classList.remove("visible");
    }
  }

  // Scale down uploaded photos so they fit inside localStorage
  function resizePhoto(file, onDone) {
    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const maxWidth = 800;
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);

        onDone(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = function () {
        imageError.textContent = "Could not load that image file.";
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  imageFileInput.addEventListener("change", function () {
    imageError.textContent = "";
    const file = imageFileInput.files[0];
    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      imageError.textContent = "Please choose a valid image file (JPG, PNG, etc.).";
      imageFileInput.value = "";
      return;
    }

    resizePhoto(file, function (dataUrl) {
      uploadedImage = dataUrl;
      imageUrlInput.value = "";
      setPreview(uploadedImage);
    });
  });

  imageUrlInput.addEventListener("input", function () {
    imageError.textContent = "";
    uploadedImage = "";
    imageFileInput.value = "";
    setPreview(imageUrlInput.value.trim());
  });

  imagePreview.addEventListener("error", function () {
    if (imagePreviewBox.classList.contains("visible")) {
      imageError.textContent = "Could not load preview from this image link.";
    }
  });

  imagePreview.addEventListener("load", function () {
    imageError.textContent = "";
  });

  clearImageBtn.addEventListener("click", function () {
    uploadedImage = "";
    imageFileInput.value = "";
    imageUrlInput.value = "";
    imageError.textContent = "";
    setPreview("");
  });

  function clearErrors() {
    titleError.textContent = "";
    categoryError.textContent = "";
    prepTimeError.textContent = "";
    imageError.textContent = "";
    ingredientsError.textContent = "";
    instructionsError.textContent = "";
  }

  // Pre-fill form if opened via Edit button
  function loadEditRecipe() {
    const savedId = localStorage.getItem(EDIT_ID_KEY);
    if (!savedId) {
      return;
    }

    const recipes = loadData(RECIPES_KEY, []);
    const recipe = recipes.find(function (item) {
      return item.id === Number(savedId);
    });

    if (recipe) {
      editingId = recipe.id;
      titleInput.value = recipe.title;
      categoryInput.value = recipe.category;
      prepTimeInput.value = recipe.prepTime;
      ingredientsInput.value = recipe.ingredients;
      instructionsInput.value = recipe.instructions;

      if (recipe.imageUrl) {
        if (recipe.imageUrl.startsWith("data:image")) {
          uploadedImage = recipe.imageUrl;
          imageUrlInput.value = "";
        } else {
          uploadedImage = "";
          imageUrlInput.value = recipe.imageUrl;
        }
        setPreview(recipe.imageUrl);
      }

      submitRecipeBtn.textContent = "Update recipe";
    }
  }

  function validateForm() {
    clearErrors();
    let valid = true;

    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const prepTime = Number(prepTimeInput.value);
    const ingredients = ingredientsInput.value.trim();
    const instructions = instructionsInput.value.trim();

    if (title.length < 3 || title.length > 80) {
      titleError.textContent = "Please enter a title between 3 and 80 characters.";
      valid = false;
    }

    if (!category) {
      categoryError.textContent = "Please choose a category.";
      valid = false;
    }

    if (!prepTimeInput.value || isNaN(prepTime) || prepTime < 1 || prepTime > 480) {
      prepTimeError.textContent = "Prep time must be between 1 and 480 minutes.";
      valid = false;
    }

    if (ingredients.length < 10) {
      ingredientsError.textContent = "Please list ingredients (at least 10 characters).";
      valid = false;
    }

    if (instructions.length < 20) {
      instructionsError.textContent = "Please enter instructions (at least 20 characters).";
      valid = false;
    }

    return valid;
  }

  recipeForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const recipes = loadData(RECIPES_KEY, []);
    const requests = loadData(REQUESTS_KEY, []);
    const user = loadData(CURRENT_USER_KEY, null);
    const author = user ? user.fullName : "Community Member";
    const role = user && user.role === "staff" ? "Staff" : "Member";

    const title = titleInput.value.trim();
    const category = categoryInput.value;
    const prepTime = Number(prepTimeInput.value);
    const imageUrl = uploadedImage || imageUrlInput.value.trim();
    const ingredients = ingredientsInput.value.trim();
    const instructions = instructionsInput.value.trim();
    const summary = instructions.length > 90 ? instructions.slice(0, 90) + "..." : instructions;

    if (editingId !== null) {
      const updated = recipes.map(function (recipe) {
        if (recipe.id === editingId) {
          return {
            id: recipe.id,
            title: title,
            category: category,
            status: recipe.status,
            prepTime: prepTime,
            author: recipe.author,
            imageLabel: recipe.imageLabel,
            imageUrl: imageUrl,
            description: summary,
            ingredients: ingredients,
            instructions: instructions
          };
        }
        return recipe;
      });

      saveData(RECIPES_KEY, updated);
      localStorage.removeItem(EDIT_ID_KEY);
      editingId = null;
      uploadedImage = "";
      submitRecipeBtn.textContent = "Save recipe";
      recipeForm.reset();
      setPreview("");
      renderTable();
      alert("Recipe updated successfully!");
    } else {
      const newId = Date.now();
      recipes.push({
        id: newId,
        title: title,
        category: category,
        status: "pending",
        prepTime: prepTime,
        author: author,
        imageLabel: "Photo: " + title.toLowerCase(),
        imageUrl: imageUrl,
        description: summary,
        ingredients: ingredients,
        instructions: instructions
      });
      saveData(RECIPES_KEY, recipes);

      const nextReqId = requests.length > 0 ? requests[requests.length - 1].id + 1 : 101;
      requests.push({
        id: nextReqId,
        title: title + " (new recipe)",
        submittedBy: author,
        role: role,
        status: "pending",
        recipeId: newId
      });
      saveData(REQUESTS_KEY, requests);

      uploadedImage = "";
      recipeForm.reset();
      setPreview("");
      renderTable();
      alert("Recipe submitted! It is now Pending staff approval.");
    }
  });

  resetRecipeBtn.addEventListener("click", function () {
    clearErrors();
    editingId = null;
    uploadedImage = "";
    localStorage.removeItem(EDIT_ID_KEY);
    submitRecipeBtn.textContent = "Save recipe";
    setPreview("");
  });

  function updateRoleColumns() {
    const isMember = roleView.value === "member";
    const headers = statusTable.querySelectorAll("thead th");
    const lastHeader = headers[headers.length - 1];
    if (lastHeader) {
      lastHeader.style.display = isMember ? "none" : "";
    }

    const rows = statusTableBody.querySelectorAll("tr");
    rows.forEach(function (row) {
      const lastCell = row.cells[row.cells.length - 1];
      if (lastCell && row.cells.length > 1) {
        lastCell.style.display = isMember ? "none" : "";
      }
    });
  }

  function openPhotoPopup(src, title) {
    const existing = document.getElementById("tablePhotoOverlay");
    if (existing) {
      existing.remove();
    }

    const overlay = document.createElement("div");
    overlay.id = "tablePhotoOverlay";
    overlay.className = "modal-overlay";

    overlay.innerHTML = `
      <div class="modal-box photo-box">
        <h3>${title}</h3>
        <img src="${src}" alt="${title}" class="modal-image">
        <button type="button" class="btn" id="closeTablePhotoBtn">Close</button>
      </div>
    `;

    document.body.appendChild(overlay);
    document.getElementById("closeTablePhotoBtn").addEventListener("click", function () {
      overlay.remove();
    });
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) {
        overlay.remove();
      }
    });
  }

  function renderTable() {
    const requests = loadData(REQUESTS_KEY, []);
    const recipes = loadData(RECIPES_KEY, []);
    statusTableBody.innerHTML = "";

    if (requests.length === 0) {
      statusTableBody.innerHTML = '<tr><td colspan="7">No requests found.</td></tr>';
      updateRoleColumns();
      return;
    }

    requests.forEach(function (req) {
      const recipe = recipes.find(function (item) {
        return item.id === req.recipeId;
      });
      const thumbHtml =
        recipe && recipe.imageUrl
          ? `<img src="${recipe.imageUrl}" alt="${req.title}" class="table-thumb">`
          : '<span class="table-no-photo">No photo</span>';

      const row = document.createElement("tr");
      row.setAttribute("data-id", req.id);

      row.innerHTML = `
        <td>#${req.id}</td>
        <td>${thumbHtml}</td>
        <td>${req.title}</td>
        <td>${req.submittedBy}</td>
        <td>${req.role}</td>
        <td><span class="badge ${req.status}">${formatStatus(req.status)}</span></td>
        <td>
          <div class="row-actions">
            <select aria-label="Change status for request ${req.id}">
              <option value="approved" ${req.status === "approved" ? "selected" : ""}>Approved</option>
              <option value="pending" ${req.status === "pending" ? "selected" : ""}>Pending</option>
              <option value="revision" ${req.status === "revision" ? "selected" : ""}>Revision Needed</option>
            </select>
            <button type="button" class="btn btn-small" data-action="update">Update</button>
            <button type="button" class="btn btn-small btn-delete" data-action="delete">Delete</button>
          </div>
        </td>
      `;

      statusTableBody.appendChild(row);
    });

    updateRoleColumns();
  }

  statusTableBody.addEventListener("click", function (event) {
    const thumb = event.target.closest("img.table-thumb");
    if (thumb) {
      openPhotoPopup(thumb.src, thumb.alt);
      return;
    }

    const button = event.target.closest("button[data-action]");
    if (!button) {
      return;
    }

    const row = button.closest("tr");
    const reqId = Number(row.getAttribute("data-id"));
    const action = button.getAttribute("data-action");
    const requests = loadData(REQUESTS_KEY, []);

    if (action === "update") {
      const newStatus = row.querySelector("select").value;
      const badge = row.querySelector(".badge");
      badge.className = "badge " + newStatus;
      badge.textContent = formatStatus(newStatus);

      let linkedId = null;
      const updatedReqs = requests.map(function (req) {
        if (req.id === reqId) {
          linkedId = req.recipeId;
          return {
            id: req.id,
            title: req.title,
            submittedBy: req.submittedBy,
            role: req.role,
            status: newStatus,
            recipeId: req.recipeId
          };
        }
        return req;
      });
      saveData(REQUESTS_KEY, updatedReqs);

      if (linkedId !== null) {
        const recipes = loadData(RECIPES_KEY, []);
        const updatedRecipes = recipes.map(function (recipe) {
          if (recipe.id === linkedId) {
            recipe.status = newStatus;
          }
          return recipe;
        });
        saveData(RECIPES_KEY, updatedRecipes);
      }
    } else if (action === "delete") {
      const remaining = requests.filter(function (req) {
        return req.id !== reqId;
      });
      saveData(REQUESTS_KEY, remaining);
      renderTable();
    }
  });

  roleView.addEventListener("change", updateRoleColumns);

  loadEditRecipe();
  renderTable();
}

// Auth page: login and registration
function setupAuthPage() {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  if (!loginForm || !registerForm) {
    return;
  }

  loginForm.noValidate = true;
  registerForm.noValidate = true;

  function checkEmail(email) {
    const atPos = email.indexOf("@");
    const dotPos = email.lastIndexOf(".");
    return atPos > 0 && dotPos > atPos + 1 && dotPos < email.length - 1;
  }

  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const password = document.getElementById("registerPassword").value;
    const role = document.getElementById("userRole").value;

    const fullNameError = document.getElementById("fullNameError");
    const emailError = document.getElementById("registerEmailError");
    const passwordError = document.getElementById("registerPasswordError");
    const roleError = document.getElementById("userRoleError");

    fullNameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    roleError.textContent = "";

    let valid = true;

    if (fullName.length < 3) {
      fullNameError.textContent = "Full name must be at least 3 characters.";
      valid = false;
    }

    if (!checkEmail(email)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (password.length < 8) {
      passwordError.textContent = "Password must be at least 8 characters.";
      valid = false;
    }

    if (!role) {
      roleError.textContent = "Please select a role.";
      valid = false;
    }

    if (!valid) {
      return;
    }

    const users = loadData(USERS_KEY, []);
    const exists = users.some(function (u) {
      return u.email === email;
    });

    if (exists) {
      emailError.textContent = "An account with this email already exists.";
      return;
    }

    users.push({
      id: Date.now(),
      fullName: fullName,
      email: email,
      password: password,
      role: role
    });
    saveData(USERS_KEY, users);

    registerForm.reset();
    alert("Account created successfully! You can now log in.");
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const emailError = document.getElementById("loginEmailError");
    const passwordError = document.getElementById("loginPasswordError");

    emailError.textContent = "";
    passwordError.textContent = "";

    let valid = true;

    if (!checkEmail(email)) {
      emailError.textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (password.length < 8) {
      passwordError.textContent = "Password must be at least 8 characters.";
      valid = false;
    }

    if (!valid) {
      return;
    }

    const users = loadData(USERS_KEY, []);
    const matched = users.find(function (u) {
      return u.email === email && u.password === password;
    });

    if (!matched) {
      passwordError.textContent = "Invalid email or password.";
      return;
    }

    saveData(CURRENT_USER_KEY, {
      fullName: matched.fullName,
      email: matched.email,
      role: matched.role
    });

    window.location.href = "index.html";
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initStorage();
  updateNavbar();
  setupIndexPage();
  setupManagePage();
  setupAuthPage();
});
