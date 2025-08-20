/**
 * SEO Form CDN Snippet
 * Usage: <script src="path/to/seo-form-cdn.js"></script>
 * Then call: SEOFormCDN.init('container-id');
 */

(function(window, document) {
    'use strict';
    
    const SEOFormCDN = {
        // CSS styles as a string
        styles: `
            .seo-form-container {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 40px 20px;
                background: linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 100%);
                border-radius: 16px;
                position: relative;
                overflow: hidden;
                box-sizing: border-box;
            }

            .seo-form-container * {
                box-sizing: border-box;
            }

            .seo-form-container::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:%23f0f0f0;stop-opacity:0.1"/><stop offset="100%" style="stop-color:%23ffffff;stop-opacity:0.05"/></linearGradient></defs><rect width="1200" height="800" fill="url(%23bg)"/></svg>') center/cover;
                z-index: -1;
            }

            .seo-form-header {
                text-align: center;
                margin-bottom: 40px;
            }

            .seo-form-title {
                color: white;
                font-size: 2.2rem;
                font-weight: 300;
                margin-bottom: 8px;
                line-height: 1.2;
                margin-top: 0;
            }

            .seo-form-subtitle {
                color: rgba(255, 255, 255, 0.8);
                font-size: 1rem;
                font-weight: 400;
                margin: 0;
            }

            .seo-form-content {
                background: rgba(255, 255, 255, 0.95);
                padding: 32px;
                border-radius: 12px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                backdrop-filter: blur(10px);
            }

            .seo-form-row {
                display: flex;
                gap: 16px;
                margin-bottom: 24px;
                align-items: end;
            }

            .seo-form-group {
                flex: 1;
            }

            .seo-form-label {
                display: block;
                margin-bottom: 8px;
                color: #333;
                font-weight: 500;
                font-size: 0.95rem;
            }

            .seo-form-input, .seo-form-select {
                width: 100%;
                padding: 16px;
                border: 2px solid #e1e5e9;
                border-radius: 8px;
                font-size: 1rem;
                transition: all 0.3s ease;
                background: white;
                box-sizing: border-box;
                font-family: inherit;
            }

            .seo-form-input:focus, .seo-form-select:focus {
                outline: none;
                border-color: #ff6b35;
                box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
            }

            .seo-form-select {
                cursor: pointer;
                appearance: none;
                background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
                background-position: right 12px center;
                background-repeat: no-repeat;
                background-size: 16px;
                padding-right: 40px;
            }

            .seo-form-submit-btn {
                background: #ff6b35;
                color: white;
                border: none;
                padding: 16px 24px;
                border-radius: 8px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                min-width: 120px;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                font-family: inherit;
            }

            .seo-form-submit-btn:hover {
                background: #e55a2b;
                transform: translateY(-2px);
                box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
            }

            .seo-form-submit-btn:active {
                transform: translateY(0);
            }

            .seo-form-submit-btn::after {
                content: '→';
                font-size: 1.2rem;
                font-weight: bold;
            }

            .seo-form-submit-btn:disabled {
                background: #ccc;
                cursor: not-allowed;
                transform: none;
                box-shadow: none;
            }

            .seo-form-progress {
                position: absolute;
                bottom: 50px;
                right: 20px;
                color: pink;
                padding: 12px 20px;
                border-radius: 25px;
                font-size: 0.9rem;
                font-weight: 600;
                min-width: 120px;
            }

            .progress-bar {
                width: 100%;
                height: 4px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 2px;
                margin-top: 8px;
                overflow: hidden;
            }

            .progress-fill {
                height: 100%;
                background: white;
                border-radius: 2px;
                transition: width 0.5s ease;
                width: 50%;
            }

            .seo-form-step {
                transition: all 0.5s ease;
                opacity: 1;
                transform: translateX(0);
            }

            .seo-form-step.slide-out-left {
                opacity: 0;
                transform: translateX(-100px);
            }

            .seo-form-step.slide-in-right {
                opacity: 0;
                transform: translateX(100px);
            }

            .seo-form-back {
                text-align: center;
                margin-top: 20px;
            }

            .seo-form-back-btn {
                background: transparent;
                border: none;
                color: #666;
                font-size: 0.9rem;
                cursor: pointer;
                padding: 8px 16px;
                border-radius: 6px;
                transition: all 0.3s ease;
                font-family: inherit;
            }

            .seo-form-back-btn:hover {
                background: #f5f5f5;
                color:red;
            }

            .seo-form-error {
                color: #dc2626;
                font-size: 0.875rem;
                margin-top: 4px;
                display: none;
            }

            .seo-form-input.error, .seo-form-select.error {
                border-color: #dc2626;
            }

            .seo-form-success {
                background: #10b981;
                color: white;
                padding: 16px;
                border-radius: 8px;
                text-align: center;
                margin-top: 16px;
                display: none;
            }

            @media (max-width: 768px) {
                .seo-form-row {
                    flex-direction: column;
                    gap: 0;
                }
                
                .seo-form-title {
                    font-size: 1.8rem;
                }
                
                .seo-form-content {
                    padding: 24px;
                }
                
                .seo-form-container {
                    margin: 20px;
                    padding: 20px;
                }
            }
        `,

        // HTML template
        template: `
            <div class="seo-form-container">
                <div class="seo-form-header">
                    <h1 class="seo-form-title">Get Your Free SEO Audit Report</h1>
                    <p class="seo-form-subtitle">Discover what's holding your website back — it only takes 30 seconds</p>
                </div>
                
                <div class="seo-form-content">
                    <form class="seo-form">
                        <!-- Step 1: Domain -->
                        <div class="seo-form-step" data-step="1">
                            <div class="seo-form-row">
                                <div class="seo-form-group">
                                    <label class="seo-form-label" for="seo-domain">What's your website domain?</label>
                                    <input type="text" id="seo-domain" name="domain" class="seo-form-input" placeholder="example.com" required>
                                    <div class="seo-form-error" data-error="domain">Please enter a valid domain</div>
                                </div>
                                <button type="button" class="seo-form-submit-btn" id="next-step-btn">
                                    Next
                                </button>
                            </div>
                        </div>

                        <!-- Step 2: Email -->
                        <div class="seo-form-step" data-step="2" style="display: none;">
                            <div class="seo-form-row">
                                <div class="seo-form-group">
                                    <label class="seo-form-label" for="seo-email">Where should we send your SEO report?</label>
                                    <input type="email" id="seo-email" name="email" class="seo-form-input" placeholder="your@email.com" required>
                                    <div class="seo-form-error" data-error="email">Please enter a valid email address</div>
                                </div>
                                <button type="submit" class="seo-form-submit-btn" id="submit-btn">
                                    Get My Report
                                </button>
                            </div>
                            <div class="seo-form-back">
                                <button type="button" class="seo-form-back-btn" id="back-btn">←</button>
                            </div>
                        </div>
                    </form>
                    
                    <div class="seo-form-success">
                        🎉 Perfect! Your SEO audit report is being generated. Check your email in the next few minutes!
                    </div>
                </div>
                
                <div class="seo-form-progress">
                    <span class="progress-text"><span id="current-step">1</span>/2</span>
                </div>
            </div>
        `,

        // Form class
        FormHandler: class {
            constructor(container) {
                this.container = container;
                this.form = container.querySelector('.seo-form');
                this.emailInput = container.querySelector('#seo-email');
                this.domainInput = container.querySelector('#seo-domain');
                this.nextBtn = container.querySelector('#next-step-btn');
                this.submitBtn = container.querySelector('#submit-btn');
                this.backBtn = container.querySelector('#back-btn');
                this.successMessage = container.querySelector('.seo-form-success');
                this.currentStepElement = container.querySelector('#current-step');
                this.progressFill = container.querySelector('#progress-fill');
                
                this.currentStep = 1;
                this.totalSteps = 2;
                
                this.init();
            }
            
            init() {
                this.form.addEventListener('submit', this.handleSubmit.bind(this));
                this.nextBtn.addEventListener('click', this.nextStep.bind(this));
                this.backBtn.addEventListener('click', this.prevStep.bind(this));
                
                // Validation events
                this.emailInput.addEventListener('blur', this.validateEmail.bind(this));
                this.domainInput.addEventListener('blur', this.validateDomain.bind(this));
                
                // Real-time validation
                this.emailInput.addEventListener('input', this.clearError.bind(this, 'email'));
                this.domainInput.addEventListener('input', this.clearError.bind(this, 'domain'));
                
                // Enter key navigation
                this.domainInput.addEventListener('keypress', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        this.nextStep();
                    }
                });
                
                // Focus on first input
                setTimeout(() => this.domainInput.focus(), 100);
            }
            
            validateEmail() {
                const email = this.emailInput.value.trim();
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                
                if (!email || !emailRegex.test(email)) {
                    this.showError('email', 'Please enter a valid email address');
                    return false;
                }
                
                this.clearError('email');
                return true;
            }
            
            validateDomain() {
                const domain = this.domainInput.value.trim();
                const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9]?\.([a-zA-Z]{2,}(\.[a-zA-Z]{2,})?)$/;
                
                if (!domain) {
                    this.showError('domain', 'Please enter your website domain');
                    return false;
                }
                
                // Remove protocol if present
                const cleanDomain = domain.replace(/^https?:\/\//, '').replace(/^www\./, '');
                
                if (!domainRegex.test(cleanDomain) && !cleanDomain.includes('.')) {
                    this.showError('domain', 'Please enter a valid domain (e.g., example.com)');
                    return false;
                }
                
                this.clearError('domain');
                return true;
            }
            
            nextStep() {
                if (this.currentStep === 1) {
                    if (!this.validateDomain()) {
                        return;
                    }
                    this.goToStep(2);
                }
            }
            
            prevStep() {
                if (this.currentStep === 2) {
                    this.goToStep(1);
                }
            }
            
            goToStep(stepNumber) {
                const currentStepEl = this.container.querySelector(`[data-step="${this.currentStep}"]`);
                const nextStepEl = this.container.querySelector(`[data-step="${stepNumber}"]`);
                
                if (!currentStepEl || !nextStepEl) return;
                
                // Animate out current step
                currentStepEl.style.display = 'none';
                
                // Animate in next step
                nextStepEl.style.display = 'block';
                nextStepEl.classList.add('slide-in-right');
                
                setTimeout(() => {
                    nextStepEl.classList.remove('slide-in-right');
                }, 50);
                
                // Update current step
                this.currentStep = stepNumber;
                this.currentStepElement.textContent = stepNumber;
                
                // Update progress bar
                const progressPercentage = (stepNumber / this.totalSteps) * 100;
                this.progressFill.style.width = `${progressPercentage}%`;
                
                // Focus on the input in the new step
                setTimeout(() => {
                    if (stepNumber === 1) {
                        this.domainInput.focus();
                    } else if (stepNumber === 2) {
                        this.emailInput.focus();
                    }
                }, 300);
            }
            
            showError(field, message) {
                const input = field === 'email' ? this.emailInput : this.domainInput;
                const errorElement = this.container.querySelector(`[data-error="${field}"]`);
                
                input.classList.add('error');
                errorElement.textContent = message;
                errorElement.style.display = 'block';
            }
            
            clearError(field) {
                const input = field === 'email' ? this.emailInput : this.domainInput;
                const errorElement = this.container.querySelector(`[data-error="${field}"]`);
                
                input.classList.remove('error');
                errorElement.style.display = 'none';
            }
            
            async handleSubmit(e) {
                e.preventDefault();
                
                // Only validate email on final submit (we're on step 2)
                const isEmailValid = this.validateEmail();
                
                if (!isEmailValid) {
                    return;
                }
                
                // Show loading state
                const originalText = this.submitBtn.innerHTML;
                this.submitBtn.innerHTML = 'Generating Report...';
                this.submitBtn.disabled = true;
                
                try {
                    // Prepare form data
                    const formData = {
                        email: this.emailInput.value.trim(),
                        domain: this.domainInput.value.trim(),
                        type: 'seo_audit_request',
                        timestamp: new Date().toISOString()
                    };
                    
                    // Call custom callback if provided
                    if (typeof window.onSEOFormSubmit === 'function') {
                        await window.onSEOFormSubmit(formData);
                    } else if (typeof window.onInsuranceFormSubmit === 'function') {
                        // Backward compatibility
                        await window.onInsuranceFormSubmit(formData);
                    } else {
                        // Default behavior - log to console
                        console.log('SEO Audit form submitted:', formData);
                        await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
                    }
                    
                    // Hide progress indicator
                    const progressEl = this.container.querySelector('.seo-form-progress');
                    if (progressEl) progressEl.style.display = 'none';
                    
                    // Show success message
                    this.form.style.display = 'none';
                    this.successMessage.style.display = 'block';
                    
                    // Fire custom event
                    const event = new CustomEvent('seoAuditFormSubmitted', { 
                        detail: formData 
                    });
                    window.dispatchEvent(event);
                    
                } catch (error) {
                    console.error('Form submission error:', error);
                    alert('There was an error generating your report. Please try again.');
                } finally {
                    this.submitBtn.innerHTML = originalText;
                    this.submitBtn.disabled = false;
                }
            }
        },

        // Main initialization function
        init: function(containerId, options = {}) {
            const container = document.getElementById(containerId);
            if (!container) {
                console.error('SEO Form: Container element not found:', containerId);
                return null;
            }

            // Inject styles if not already present
            if (!document.getElementById('seo-form-styles')) {
                const styleSheet = document.createElement('style');
                styleSheet.id = 'seo-form-styles';
                styleSheet.textContent = this.styles;
                document.head.appendChild(styleSheet);
            }

            // Insert HTML template
            container.innerHTML = this.template;

            // Customize text if options provided
            if (options.title) {
                container.querySelector('.seo-form-title').textContent = options.title;
            }
            if (options.subtitle) {
                container.querySelector('.seo-form-subtitle').textContent = options.subtitle;
            }
            if (options.domainLabel) {
                container.querySelector('label[for="seo-domain"]').textContent = options.domainLabel;
            }
            if (options.emailLabel) {
                container.querySelector('label[for="seo-email"]').textContent = options.emailLabel;
            }
            if (options.buttonText) {
                const btn = container.querySelector('#submit-btn');
                btn.innerHTML = options.buttonText + '<span style="margin-left: 8px;">→</span>';
            }
            if (options.nextButtonText) {
                const nextBtn = container.querySelector('#next-step-btn');
                nextBtn.innerHTML = options.nextButtonText + '<span style="margin-left: 8px;">→</span>';
            }

            // Initialize form handler
            const formHandler = new this.FormHandler(container);
            
            return formHandler;
        }
    };

    // Expose to global scope
    window.SEOFormCDN = SEOFormCDN;

    // Auto-initialize if data-auto-init attribute is present
    document.addEventListener('DOMContentLoaded', function() {
        const autoInitElements = document.querySelectorAll('[data-seo-form-auto-init]');
        autoInitElements.forEach(element => {
            SEOFormCDN.init(element.id);
        });
    });

})(window, document);
