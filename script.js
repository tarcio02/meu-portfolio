lucide.createIcons();

// Data
const projects = [
    {
        id: 1,
        title: "E-commerce Dashboard",
        description: "Dashboard completo para gerenciamento de e-commerce com gráficos interativos e relatórios.",
        longDescription: "Aplicação web para gestão de vendas, estoque e relatórios financeiros. Inclui gráficos dinâmicos, filtros avançados e exportação de dados em múltiplos formatos.",
        tags: ["React", "TypeScript", "Tailwind"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
        github: "#",
        live: "#",
    },
    {
        id: 2,
        title: "App de Tarefas",
        description: "Aplicativo de gerenciamento de tarefas com drag-and-drop e sincronização em tempo real.",
        longDescription: "Ferramenta de produtividade que permite organizar tarefas em quadros estilo Kanban, com sincronização em tempo real entre dispositivos e notificações inteligentes.",
        tags: ["React", "Firebase", "CSS"],
        image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
        github: "#",
        live: "#",
    },
    {
        id: 3,
        title: "Landing Page SaaS",
        description: "Landing page moderna e responsiva para produto SaaS com animações elegantes.",
        longDescription: "Página de destino otimizada para conversão com seções animadas, integração com formulários de newsletter e design totalmente responsivo.",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
        github: "#",
        live: "#",
    },
    {
        id: 4,
        title: "API REST Blog",
        description: "Sistema de blog completo com API RESTful, autenticação JWT e painel administrativo.",
        longDescription: "Backend e frontend de um sistema de blog com CRUD completo, autenticação via JWT, upload de imagens e painel de administração para gerenciar posts e comentários.",
        tags: ["Node.js", "TypeScript", "React"],
        image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&h=400&fit=crop",
        github: "#",
        live: "#",
    },
    {
        id: 5,
        title: "Portfolio Fotográfico",
        description: "Site minimalista para fotógrafo com galeria interativa e lightbox.",
        longDescription: "Website de portfólio para fotógrafo profissional com galeria masonry, lightbox com navegação por gestos e carregamento otimizado de imagens.",
        tags: ["HTML", "CSS", "JavaScript"],
        image: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=400&fit=crop",
        github: "#",
        live: "#",
    },
    {
        id: 6,
        title: "Chat em Tempo Real",
        description: "Aplicativo de chat com WebSockets, salas e indicadores de digitação.",
        longDescription: "Plataforma de mensagens instantâneas com suporte a salas de chat, envio de imagens, indicadores de presença e digitação, construída com WebSockets.",
        tags: ["React", "Node.js", "Firebase"],
        image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&h=400&fit=crop",
        github: "#",
        live: "#",
    },
];

const skills = [
    { name: "HTML5", level: 95 },
    { name: "CSS3 / Sass", level: 90 },
    { name: "JavaScript", level: 92 },
    { name: "TypeScript", level: 85 },
    { name: "React", level: 88 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Git / GitHub", level: 85 },
    { name: "Node.js", level: 75 },
    { name: "Firebase", level: 70 },
    { name: "Figma", level: 78 },
];

// DOM Elements
const navbar = document.getElementById('navbar');
const themeToggles = [document.getElementById('theme-toggle'), document.getElementById('theme-toggle-mobile')];
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const projectsGrid = document.getElementById('projects-grid');
const projectFilters = document.getElementById('project-filters');
const skillsContainer = document.getElementById('skills-container');
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const projectModal = document.getElementById('project-modal');
const closeModal = document.getElementById('close-modal');

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        navbar.classList.add('nav-py-scrolled');
        navbar.classList.remove('nav-py-normal');
        navbar.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1)';
        navbar.style.backgroundColor = 'hsl(var(--nav-bg))';
        navbar.style.backdropFilter = 'blur(12px)';
    } else {
        navbar.classList.remove('nav-py-scrolled');
        navbar.classList.add('nav-py-normal');
        navbar.style.boxShadow = 'none';
        navbar.style.backgroundColor = 'transparent';
        navbar.style.backdropFilter = 'none';
    }
});

// Theme Toggle
function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    const isDark = document.documentElement.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggles.forEach(btn => {
    if (btn) btn.addEventListener('click', toggleTheme);
});

// Initialize Theme
if (localStorage.getItem('theme') === 'light') {
    document.documentElement.classList.remove('dark');
} else {
    document.documentElement.classList.add('dark');
}

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    const isActive = mobileMenu.classList.contains('active');
    const menuIcon = menuToggle.querySelector('.menu-icon');
    const xIcon = menuToggle.querySelector('.x-icon');
    
    if (!isActive) {
        menuIcon.classList.remove('hidden');
        xIcon.classList.add('hidden');
    } else {
        menuIcon.classList.add('hidden');
        xIcon.classList.remove('hidden');
    }
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        menuToggle.querySelector('.menu-icon').classList.remove('hidden');
        menuToggle.querySelector('.x-icon').classList.add('hidden');
    });
});

// Projects Filtering & Rendering
let currentFilter = 'Todos';

function renderFilters() {
    const allTags = ['Todos', ...new Set(projects.flatMap(p => p.tags))];
    projectFilters.innerHTML = allTags.map(tag => `
        <button class="filter-btn btn ${currentFilter === tag ? 'btn-primary' : 'btn-outline'}" data-tag="${tag}">
            ${tag}
        </button>
    `).join('');

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.getAttribute('data-tag');
            renderFilters();
            renderProjects();
        });
    });
}

function renderProjects() {
    const filtered = currentFilter === 'Todos' 
        ? projects 
        : projects.filter(p => p.tags.includes(currentFilter));

    projectsGrid.innerHTML = filtered.map(project => `
        <div class="card-glass project-card" data-id="${project.id}" style="cursor: pointer; overflow: hidden; padding: 0;">
            <div style="overflow: hidden; position: relative;">
                <img src="${project.image}" alt="${project.title}" class="project-card-img" loading="lazy">
            </div>
            <div style="padding: 1.25rem;">
                <h3 class="font-semibold text-lg" style="margin-bottom: 0.5rem;">${project.title}</h3>
                <p class="text-sm text-muted-foreground" style="margin-bottom: 0.75rem; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${project.description}</p>
                <div class="flex flex-wrap gap-2">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.getAttribute('data-id'));
            openProjectModal(projects.find(p => p.id === id));
        });
    });
}

// Modal Logic
function openProjectModal(project) {
    document.getElementById('modal-image').src = project.image;
    document.getElementById('modal-title').innerText = project.title;
    document.getElementById('modal-description').innerText = project.longDescription;
    document.getElementById('modal-tags').innerHTML = project.tags.map(tag => `
        <span class="tag">${tag}</span>
    `).join('');
    document.getElementById('modal-github').href = project.github;
    document.getElementById('modal-live').href = project.live;

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

closeModal.addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

projectModal.querySelector('.modal-overlay').addEventListener('click', () => {
    closeModal.click();
});

// Skills Rendering
function renderSkills() {
    skillsContainer.innerHTML = skills.map(skill => `
        <div>
            <div class="flex justify-between" style="margin-bottom: 0.5rem;">
                <span class="text-sm font-medium">${skill.name}</span>
                <span class="mono text-xs text-primary">${skill.level}%</span>
            </div>
            <div class="skill-bar-bg">
                <div class="skill-bar-fill" style="width: ${skill.level}%"></div>
            </div>
        </div>
    `).join('');
}

// Contact Form
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const originalContent = submitBtn.innerHTML;
    submitBtn.innerHTML = 'Mensagem enviada! ✓';
    submitBtn.style.opacity = '0.9';
    contactForm.reset();
    
    setTimeout(() => {
        submitBtn.innerHTML = originalContent;
        submitBtn.style.opacity = '1';
    }, 3000);
});

// Initial Render
renderFilters();
renderProjects();
renderSkills();
