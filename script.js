

document.addEventListener('DOMContentLoaded', () => {
    // ---------- DOM Elements ----------
    const navbar = document.getElementById('navbar');
    const searchIcon = document.getElementById('searchIcon');
    const playBtn = document.getElementById('playBtn');
    const mylistBtn = document.getElementById('mylistBtn');
    const movieCards = document.querySelectorAll('.movie-card');
    const modal = document.getElementById('movieModal');
    const closeModal = document.querySelector('.close-modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalYear = document.getElementById('modalYear');
    const modalRating = document.getElementById('modalRating');
    const modalDesc = document.getElementById('modalDesc');
    const toastMsg = document.getElementById('toastMsg');

    // My List Storage (using localStorage)
    let myList = JSON.parse(localStorage.getItem('netflix_myList')) || [];

    // Helper: Show Toast Message
    function showToast(message) {
        toastMsg.textContent = message;
        toastMsg.classList.add('show');
        setTimeout(() => {
            toastMsg.classList.remove('show');
        }, 2000);
    }

    // Update My List button state for hero section
    function updateHeroListButtonState() {
        const currentHeroTitle = document.getElementById('heroTitle').innerText;
        const isInList = myList.some(item => item.title === currentHeroTitle);
        if (mylistBtn) {
            if (isInList) {
                mylistBtn.innerHTML = '<i class="fas fa-check"></i> In My List';
            } else {
                mylistBtn.innerHTML = '<i class="fas fa-plus"></i> My List';
            }
        }
    }

    // Add or remove from My List
    function toggleMyList(movieData) {
        const exists = myList.some(item => item.title === movieData.title);
        if (exists) {
            myList = myList.filter(item => item.title !== movieData.title);
            showToast(` Removed "${movieData.title}" from My List`);
        } else {
            myList.push(movieData);
            showToast(`"${movieData.title}" added to My List`);
        }
        localStorage.setItem('netflix_myList', JSON.stringify(myList));
        updateHeroListButtonState();
    }

    // Extract movie data from a card element
    function getMovieDataFromCard(card) {
        const title = card.getAttribute('data-title') || 'Unknown';
        const year = card.getAttribute('data-year') || '2023';
        const rating = card.getAttribute('data-rating') || 'TV-14';
        const desc = card.getAttribute('data-desc') || 'No description available.';
        const imgSrc = card.querySelector('img')?.src || '';
        return { title, year, rating, desc, imgSrc };
    }

    // Open modal with movie details
    function openModal(movie) {
        modalTitle.innerText = movie.title;
        modalYear.innerText = movie.year;
        modalRating.innerText = movie.rating;
        modalDesc.innerText = movie.desc;
        modal.style.display = 'flex';
    }

    // Close modal
    function closeModalFunc() {
        modal.style.display = 'none';
    }

    // Event listeners for movie cards 
    movieCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent if clicked on overlay icons (but we still allow)
            e.stopPropagation();
            const movieData = getMovieDataFromCard(card);
            openModal(movieData);
        });

       
        const plusIcon = card.querySelector('.card-overlay i.fa-plus');
        if (plusIcon) {
            plusIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                const movieData = getMovieDataFromCard(card);
                toggleMyList(movieData);
            });
        }

        // Handle play icon overlay 
        const playIcon = card.querySelector('.card-overlay i.fa-play');
        if (playIcon) {
            playIcon.addEventListener('click', (e) => {
                e.stopPropagation();
                showToast(`🎬 Playing "${getMovieDataFromCard(card).title}" (demo)`);
            });
        }
    });

    // Modal close button
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunc);
    }
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModalFunc();
    });

    // Hero section 
    if (mylistBtn) {
        mylistBtn.addEventListener('click', () => {
            const heroTitleElem = document.getElementById('heroTitle');
            const heroDescElem = document.getElementById('heroDesc');
            const currentFeatured = {
                title: heroTitleElem.innerText,
                year: '2022',
                rating: 'TV-14',
                desc: heroDescElem.innerText,
                imgSrc: 'https://image.tmdb.org/t/p/w500/uuemjmCPHrYXlvhBuKQtfDdxjY0.jpg'
            };
            toggleMyList(currentFeatured);
        });
    }

    // Play button (simulate streaming)
    if (playBtn) {
        playBtn.addEventListener('click', () => {
            const title = document.getElementById('heroTitle').innerText;
            showToast(`🎥 Now streaming: ${title} (demo mode)`);
        });
    }

    // Search icon 
    if (searchIcon) {
        searchIcon.addEventListener('click', () => {
            const query = prompt('🔍 Search for a movie or show:');
            if (query && query.trim()) {
                let found = false;
                const allCards = document.querySelectorAll('.movie-card');
                allCards.forEach(card => {
                    const title = card.getAttribute('data-title')?.toLowerCase() || '';
                    if (title.includes(query.toLowerCase())) {
                        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        card.style.transform = 'scale(1.02)';
                        setTimeout(() => { card.style.transform = ''; }, 800);
                        found = true;
                    }
                });
                if (!found) showToast(`❌ No results for "${query}"`);
                else showToast(`🔍 Showing matches for "${query}"`);
            }
        });
    }

    // Sticky navbar effect on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.style.background = '#141414';
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.7) 100%)';
            navbar.style.boxShadow = 'none';
        }
    });

    // Auto-scroll rows with mouse wheel
    const scrollContainers = document.querySelectorAll('.row-scroll');
    scrollContainers.forEach(container => {
        container.addEventListener('wheel', (e) => {
            if (e.deltaY !== 0) {
                e.preventDefault();
                container.scrollLeft += e.deltaY;
            }
        });
    });

    
    updateHeroListButtonState();

    // Small demo: console friendly
    console.log('StreamFlix ready — Netflix clone with myList & modals');
});

document.addEventListener('DOMContentLoaded', () => {
    const bellIcon = document.querySelector('.fa-bell');
    
    if (bellIcon) {
        bellIcon.addEventListener('click', () => {
            alert(' No new notifications');
        });
    }
});

//  LOGIN/REGISTER SYSTEM 

class AuthSystem {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('streamflix_users')) || [];
        this.currentUser = JSON.parse(localStorage.getItem('streamflix_currentUser')) || null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateUIForLoggedInUser();
    }

    setupEventListeners() {
        // Modal elements
        this.authModal = document.getElementById('authModal');
        this.closeAuth = document.getElementById('closeAuth');
        this.showRegister = document.getElementById('showRegister');
        this.showLogin = document.getElementById('showLogin');
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
        
        // Buttons
        this.loginBtn = document.getElementById('loginBtn');
        this.registerBtn = document.getElementById('registerBtn');
        this.logoutBtn = document.getElementById('logoutBtn');
        
        // User icon 
        const userIcon = document.querySelector('.user-icon');
        if (userIcon) {
            userIcon.addEventListener('click', () => {
                if (!this.currentUser) {
                    this.openModal();
                }
            });
        }
        
    
        if (this.closeAuth) {
            this.closeAuth.addEventListener('click', () => this.closeModal());
        }
        
      
        if (this.showRegister) {
            this.showRegister.addEventListener('click', () => {
                this.loginForm.style.display = 'none';
                this.registerForm.style.display = 'block';
            });
        }
        
        if (this.showLogin) {
            this.showLogin.addEventListener('click', () => {
                this.registerForm.style.display = 'none';
                this.loginForm.style.display = 'block';
            });
        }
        
        // Login button
        if (this.loginBtn) {
            this.loginBtn.addEventListener('click', () => this.login());
        }
        
        // Register button
        if (this.registerBtn) {
            this.registerBtn.addEventListener('click', () => this.register());
        }
        
        // Logout button
        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => this.logout());
        }
        
       
        window.addEventListener('click', (e) => {
            if (e.target === this.authModal) {
                this.closeModal();
            }
        });
        
       
        document.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && this.authModal.style.display === 'flex') {
                if (this.loginForm.style.display !== 'none') {
                    this.login();
                } else {
                    this.register();
                }
            }
        });
    }
    
    openModal() {
        this.authModal.style.display = 'flex';
        this.loginForm.style.display = 'block';
        this.registerForm.style.display = 'none';
        // Clear inputs
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
        document.getElementById('regName').value = '';
        document.getElementById('regEmail').value = '';
        document.getElementById('regPassword').value = '';
        document.getElementById('regConfirmPassword').value = '';
    }
    
    closeModal() {
        this.authModal.style.display = 'none';
    }
    
    showToast(message, isError = false) {
        const toast = document.getElementById('authToast');
        toast.textContent = message;
        toast.style.background = isError ? '#dc2626' : '#10b981';
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
    
    login() {
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        
        if (!email || !password) {
            this.showToast('Please fill in all fields', true);
            return;
        }
        
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('streamflix_currentUser', JSON.stringify(user));
            this.updateUIForLoggedInUser();
            this.closeModal();
            this.showToast(`Welcome back, ${user.name}!`);
        } else {
            this.showToast('Invalid email or password', true);
        }
    }
    
    register() {
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        
        if (!name || !email || !password || !confirmPassword) {
            this.showToast('Please fill in all fields', true);
            return;
        }
        
        if (password !== confirmPassword) {
            this.showToast('Passwords do not match', true);
            return;
        }
        
        if (password.length < 6) {
            this.showToast('Password must be at least 6 characters', true);
            return;
        }
        
        if (this.users.find(u => u.email === email)) {
            this.showToast('Email already exists', true);
            return;
        }
        
        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            myList: []
        };
        
        this.users.push(newUser);
        localStorage.setItem('streamflix_users', JSON.stringify(this.users));
        
        this.currentUser = newUser;
        localStorage.setItem('streamflix_currentUser', JSON.stringify(newUser));
        
        this.updateUIForLoggedInUser();
        this.closeModal();
        this.showToast(`Welcome to StreamFlix, ${name}!`);
    }
    
    logout() {
        this.currentUser = null;
        localStorage.removeItem('streamflix_currentUser');
        this.updateUIForLoggedInUser();
        this.showToast('You have been logged out');
    }
    
    updateUIForLoggedInUser() {
        const userMenu = document.getElementById('userMenu');
        const userIcon = document.querySelector('.user-icon');
        const cartIcon = document.querySelector('.cart-icon');
        
        if (this.currentUser) {
            if (userMenu) {
                userMenu.style.display = 'block';
                const userNameSpan = document.getElementById('userNameDisplay');
                if (userNameSpan) {
                    userNameSpan.textContent = this.currentUser.name.split(' ')[0];
                }
            }
            if (userIcon) userIcon.style.display = 'none';
            if (cartIcon) cartIcon.style.display = 'flex';
        } else {
            if (userMenu) userMenu.style.display = 'none';
            if (userIcon) userIcon.style.display = 'block';
            if (cartIcon) cartIcon.style.display = 'none';
        }
    }
}

// Initialize Auth System
const authSystem = new AuthSystem();



document.addEventListener('DOMContentLoaded', () => {
    // Hide cart initially if not logged in
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon && !authSystem.currentUser) {
        cartIcon.style.display = 'none';
    }
    
    // profile btn functionlity
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        profileBtn.addEventListener('click', () => {
            if (authSystem.currentUser) {
                alert(` Name: ${authSystem.currentUser.name}\nEmail: ${authSystem.currentUser.email}`);
            }
        });
    }
});