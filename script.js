// Define Project Data
const projectsData = {
    1: {
        title: "Food Delivery App",
        technologies: "HTML, CSS, JavaScript (Vanilla)",
        purpose: "To provide a seamless, quick, and aesthetically pleasing interface for ordering food online. Built to simulate a real-world platform where users expect fast load times and intuitive navigation.",
        howItHelps: "It helps users instantly browse through menus, select food items, and proceed to checkout smoothly. The responsive design ensures that the ordering experience is flawless across both mobile and desktop devices."
    },
    2: {
        title: "Gym Application",
        technologies: "HTML, CSS, JavaScript (Vanilla)",
        purpose: "A sophisticated dashboard and landing page for fitness tracking and gym management focusing on a luxury aesthetic.",
        howItHelps: "Users can track their fitness progress, view available workout routines, and interact with the clean UI that eliminates distractions and focuses completely on their health goals."
    },
    3: {
        title: "Pet Health Care",
        technologies: "HTML, CSS, JavaScript (Vanilla)",
        purpose: "To serve as a comprehensive management system for pet owners and veterinarians to easily track a pet's health records, vaccine schedules, and appointments.",
        howItHelps: "By offering an accessible, friendly, and clean interface where pet records can be retrieved instantly. It aims to reduce the stress of organizing physical files by bringing all crucial pet health data into a digital format."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Setting the Current Year in Footer
    const yearSpan = document.getElementById('year');
    if(yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');
    const menuIcon = menuBtn.querySelector('i');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle Icon
        if(navLinks.classList.contains('active')) {
            menuIcon.classList.remove('bx-menu');
            menuIcon.classList.add('bx-x');
        } else {
            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');
        }
    });

    // Close menu when a link is clicked
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');
        });
    });

    // 3. Sticky Navbar & Active Link Update on Scroll
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Sticky Navbar styling
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link update
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${current}`) {
                item.classList.add('active');
            }
        });
    });

    // 4. Smooth Scrolling Logic (already covered by CSS scroll-behavior: smooth, but ensuring fallback/precision)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Modal Functionality for Projects
    const modal = document.getElementById('project-modal');
    const closeBtn = document.querySelector('.close-modal');
    const projectBtns = document.querySelectorAll('.btn-project');

    // DOM Elements inside Modal
    const modalTitle = document.getElementById('modal-title');
    const modalTech = document.getElementById('modal-tech');
    const modalPurpose = document.getElementById('modal-purpose');
    const modalHow = document.getElementById('modal-how');

    projectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const projectId = e.target.getAttribute('data-project');
            const data = projectsData[projectId];

            if(data) {
                // Populate Modal Data
                modalTitle.textContent = data.title;
                modalTech.textContent = data.technologies;
                modalPurpose.textContent = data.purpose;
                modalHow.textContent = data.howItHelps;

                // Show Modal
                modal.style.display = 'block';
                // Small timeout to allow display:block to apply before adding class for transition
                setTimeout(() => {
                    modal.classList.add('show');
                }, 10);
            }
        });
    });

    // Close Modal on X Click
    closeBtn.addEventListener('click', closeModal);

    // Close Modal on Outside Click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // Wait for transition to finish
    }

});
