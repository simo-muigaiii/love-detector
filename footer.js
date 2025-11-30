class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    font-family: 'Poppins', sans-serif;
                }
                .social-icon {
                    transition: all 0.3s ease;
                }
                .social-icon:hover {
                    transform: translateY(-3px);
                    color: #ec4899;
                }
            </style>
            <footer class="bg-gray-50 border-t border-gray-200 mt-12">
                <div class="container mx-auto px-4 py-8">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">LoveSpeak</h3>
                            <p class="text-gray-600">Discover your love language and improve your relationships.</p>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">Quick Links</h3>
                            <ul class="space-y-2">
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Home</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Take the Quiz</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">About</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">Love Languages</h3>
                            <ul class="space-y-2">
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Words of Affirmation</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Acts of Service</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Receiving Gifts</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Quality Time</a></li>
                                <li><a href="#" class="text-gray-600 hover:text-pink-500">Physical Touch</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 class="text-lg font-semibold text-gray-800 mb-4">Connect</h3>
                            <div class="flex space-x-4">
                                <a href="#" class="social-icon text-gray-600"><i data-feather="facebook"></i></a>
                                <a href="#" class="social-icon text-gray-600"><i data-feather="twitter"></i></a>
                                <a href="#" class="social-icon text-gray-600"><i data-feather="instagram"></i></a>
                                <a href="#" class="social-icon text-gray-600"><i data-feather="linkedin"></i></a>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-gray-200 mt-8 pt-8 text-center text-gray-500">
                        <p>© ${new Date().getFullYear()} LoveSpeak. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);