const projects = [
  { name: "AI Chatbot", category: "ai" },
  { name: "Portfolio Website", category: "web" },
  { name: "Java REST API", category: "java" },
  { name: "E-commerce App", category: "web" },
  { name: "ML Model", category: "ai" },
  { name: "Spring Boot App", category: "java" },
  { name: "Blog Website", category: "web" },
  { name: "Face Recognition", category: "ai" }
];

let visibleCount = 4;

function displayFeatured() {
  const container = document.getElementById("featuredProjects");
  container.innerHTML = "";
  projects.slice(0, 3).forEach(p => {
    container.innerHTML += createCard(p);
  });
}

function createCard(project) {
  return `
    <div class="card">
      <h3>${project.name}</h3>
      <p>Category: ${project.category}</p>
      <button>View</button>
    </div>
  `;
}

function openAllProjects() {
  document.getElementById("allProjectsSection").classList.remove("hidden");
  loadProjects();
}

function loadProjects() {
  const container = document.getElementById("allProjects");
  container.innerHTML = "";

  projects.slice(0, visibleCount).forEach(p => {
    container.innerHTML += createCard(p);
  });
}

function loadMore() {
  visibleCount += 3;
  loadProjects();
}

function filterProjects() {
  const search = document.getElementById("search").value.toLowerCase();
  const filter = document.getElementById("filter").value;

  const container = document.getElementById("allProjects");
  container.innerHTML = "";

  const filtered = projects.filter(p => {
    return (
      p.name.toLowerCase().includes(search) &&
      (filter === "all" || p.category === filter)
    );
  });

  filtered.forEach(p => {
    container.innerHTML += createCard(p);
  });
}

function scrollToProjects() {
  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
}

displayFeatured();