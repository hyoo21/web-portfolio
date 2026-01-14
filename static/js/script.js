// Toggle navbar (mobile)
document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector("nav button");
  const navLinks = document.createElement("div");

  navLinks.className = "md:hidden flex flex-col space-y-4 mt-4 text-center";
  navLinks.innerHTML = `
    <a href="#home" class="text-space-text hover:text-space-accent transition duration-300">Homepage</a>
    <a href="#projects" class="text-space-text hover:text-space-accent transition duration-300">Project</a>
    <a href="#contact" class="text-space-text hover:text-space-accent transition duration-300">Contact</a>
  `;

  let isOpen = false;
  menuBtn.addEventListener("click", () => {
    if (!isOpen) {
      menuBtn.parentElement.parentElement.appendChild(navLinks);
    } else {
      navLinks.remove();
    }
    isOpen = !isOpen;
  });
});

// Scroll animation
window.addEventListener('scroll', () => {
  document.querySelectorAll('.scroll-animate').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('opacity-100', 'translate-y-0');
    }
  });
});

// Animasi kursor custom
const cursor = document.createElement("div");
cursor.id = "cursor";
document.body.appendChild(cursor);

document.addEventListener("mousemove", (e) => {
  cursor.style.top = '${e.clientY}px';
  cursor.style.left = '${e.clientX}px';
});

// Data proyek langsung (tanpa backend)
const projects = [
  {
    title: "Form Pendaftaran SMK WB2",
    description: "Hanya berisi tampilan luar menggunakan HTML dan CSS.",
    link: "https://hyoo21.github.io/form-pendaftaran-siswa/",
    image: "static/images/form.png"
  },
  {
    title: "Tic Tac Toe Game",
    description: "Game Tic Tac Toe klasik dengan tampilan modern dan interaktif. Dibuat menggunakan HTML, CSS, dan JavaScript.",
    link: "https://hyoo21.github.io/tic-tac-toe/",
    image: "static/images/ttt.png"
  },
  {
    title: "Kalkulator",
    description: "Aplikasi kalkulator web modern.",
    link: "https://hyoo21.github.io/calculator/",
    image: "static/images/kallku.png"
  },
  {
    title: "Web Carousel",
    description: "halaman web yang menampilkan slider/karosel interaktif berisi card-card fitur dengan desain UI/UX yang bersih dan responsif.",
    link: "https://hyoo21.github.io/carousel-project/",
    image: "static/images/carousel.png"
  },
];

// Tampilkan data project ke halaman
function loadProjects() {
  const container = document.getElementById("projects-container");
  projects.forEach((project, index) => {
    const projectElement = document.createElement('div');
    projectElement.className = 'card scroll-animate scroll-up';
    projectElement.style.animationDelay = `${index * 0.2}s`;
    
    projectElement.innerHTML = `
      <img src="${project.image}" alt="${project.title}" class="w-full h-48 object-cover">
      <div class="p-6">
        <h3 class="text-xl font-bold mb-2 text-space-accent">${project.title}</h3>
        <p class="text-space-text/80 mb-4">${project.description}</p>
        <a href="${project.link}" target="_blank" class="btn-primary inline-block">Lihat Proyek</a>
      </div>
    `;
    
    container.appendChild(projectElement);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadProjects();
  createStars();
  handleScrollAnimations();
});

// Efek bintang-bintang di background
function createStars() {
    const container = document.getElementById('stars-container');
    if (!container) return;
    const starCount = 100;
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 2}s`;
        container.appendChild(star);
    }
}

// Handle scroll animations
function handleScrollAnimations() {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan class animasi yang sesuai
                const direction = entry.target.classList.contains('scroll-left') ? 'scroll-left' :
                                entry.target.classList.contains('scroll-right') ? 'scroll-right' :
                                entry.target.classList.contains('scroll-down') ? 'scroll-down' : 'scroll-up';
                entry.target.classList.add(direction);
            } else {
                // Reset animasi saat elemen keluar dari viewport
                entry.target.classList.remove('scroll-up', 'scroll-down', 'scroll-left', 'scroll-right');
                entry.target.classList.add('reset');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px'
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}