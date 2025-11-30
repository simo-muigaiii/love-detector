class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                nav {
                    font-family: 'Poppins', sans-serif;
                }
                .nav-link:hover {
                    color: #ec4899;
                }
                .nav-link.active {
                    color: #ec4899;
                    border-bottom: 2px solid #ec4899;
                }
            </style>
            <nav class="bg-white shadow-sm">
                <div class="container mx-auto px-4 py-4">
                    <div class="flex justify-between items-center">
                        <a href="/" class="flex items-center space-x-2">
                            <span class="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">LoveSpeak</span>
                        </a>
                        <div class="hidden md:flex items-center space-x-8">
                            <a href="/" class="nav-link active text-gray-800 font-medium">Home</a>
                            <a href="#" class="nav-link text-gray-600 hover:text-gray-800">About</a>
                            <a href="#" class="nav-link text-gray-600 hover:text-gray-800">Love Languages</a>
                            <a href="#" class="nav-link text-gray-600 hover:text-gray-800">Resources</a>
                        </div>
                        <button class="md:hidden text-gray-600 focus:outline-none">
                            <i data-feather="menu"></i>
                        </button>
                    </div>
                </div>
            </nav>
        `;
    }
}

customElements.define('custom-navbar', CustomNavbar);