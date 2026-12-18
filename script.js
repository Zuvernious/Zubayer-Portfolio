// Project information used by the interactive filter.
// Add new projects to this array when you have completed them.
const projects = [
  {
    title: "Personal Portfolio Website",
    category: ["web", "programming"],
    categoryName: "Web Development",
    description: "A responsive personal portfolio built to introduce my background, share my résumé, and present my work. It includes a searchable project filter powered by JavaScript.",
    tools: ["HTML5", "CSS3", "JavaScript"],
    icon: "⌘"
  }
];

// Keep track of the selected category so the search and filters work together.
let activeFilter = "all";

// This function checks each project and displays only the projects that match.
function renderProjects() {
  const projectGrid = document.getElementById("projectGrid");
  const searchInput = document.getElementById("projectSearch");
  const searchTerm = searchInput.value.toLowerCase().trim();

  // Clear the previous results before showing the updated list.
  projectGrid.innerHTML = "";

  let matchingProjects = [];

  // The loop checks every project in the projects array.
  projects.forEach(function(project) {
    const matchesCategory =
      activeFilter === "all" || project.category.includes(activeFilter);

    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm) ||
      project.tools.join(" ").toLowerCase().includes(searchTerm);

    // The conditional decides whether this project should be included.
    if (matchesCategory && matchesSearch) {
      matchingProjects.push(project);
    }
  });

  // If no projects match, show a helpful message instead of a blank area.
  if (matchingProjects.length === 0) {
    projectGrid.innerHTML =
      '<div class="empty-state">No projects match your search. Try another keyword or choose "All projects".</div>';
    return;
  }

  // Build a card for each matching project.
  matchingProjects.forEach(function(project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const toolTags = project.tools
      .map(function(tool) {
        return `<span>${tool}</span>`;
      })
      .join("");

    card.innerHTML = `
      <div class="project-card-top">
        <span class="project-icon">${project.icon}</span>
        <span class="project-type">${project.categoryName}</span>
      </div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-tags">${toolTags}</div>
    `;

    projectGrid.appendChild(card);
  });
}

// When a visitor clicks a category button, update the active filter.
const filterButtons = document.querySelectorAll(".filter-button");

filterButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    activeFilter = button.dataset.filter;

    // Update the visual active state of the filter buttons.
    filterButtons.forEach(function(item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    renderProjects();
  });
});

// Re-run the filter whenever the visitor types in the search box.
document.getElementById("projectSearch").addEventListener("input", renderProjects);

// Display the current year automatically in the footer.
document.getElementById("currentYear").textContent = new Date().getFullYear();

// Mobile navigation: open or close the menu when its button is clicked.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections gently as they enter the screen.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(function(item) {
    revealObserver.observe(item);
  });
} else {
  // Fallback for browsers that do not support IntersectionObserver.
  revealItems.forEach(function(item) {
    item.classList.add("visible");
  });
}

// Show the initial project list when the page loads.
renderProjects();
