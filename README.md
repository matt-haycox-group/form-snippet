# Insurance Form CDN Snippet

A beautiful, responsive insurance quote form that can be easily embedded on any website. Inspired by modern insurance platforms, this form collects email, domain, and coverage amount information with built-in validation and customizable styling.

## Features

- 🎨 **Modern Design** - Beautiful gradient background with glassmorphism effects
- 📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- ✅ **Built-in Validation** - Real-time email and domain validation
- 🚀 **Easy Integration** - Single script tag integration
- 🎛️ **Customizable** - Custom text, callbacks, and styling options
- 📊 **Analytics Ready** - Built-in event system for tracking
- 🔧 **No Dependencies** - Pure HTML, CSS, and JavaScript

## Quick Start

### Method 1: Basic Integration

```html
<!-- Add a container div -->
<div id="insurance-form"></div>

<!-- Include the CDN script -->
<script src="path/to/insurance-form-cdn.js"></script>

<!-- Initialize the form -->
<script>
    InsuranceFormCDN.init('insurance-form');
</script>
```

### Method 2: Auto-Initialize

```html
<!-- Form will auto-initialize when page loads -->
<div id="insurance-form" data-insurance-form-auto-init></div>
<script src="path/to/insurance-form-cdn.js"></script>
```

## Customization Options

### Custom Text

```javascript
InsuranceFormCDN.init('insurance-form', {
    title: 'Get Your Custom Insurance Quote',
    subtitle: 'Tailored protection for your business',
    buttonText: 'Start Application'
});
```

### Custom Form Submission Handler

```javascript
// Define your custom submission handler
window.onInsuranceFormSubmit = async function(formData) {
    console.log('Form data:', formData);
    
    // Send to your API
    const response = await fetch('/api/insurance-quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
    });
    
    if (!response.ok) {
        throw new Error('Failed to submit form');
    }
};

InsuranceFormCDN.init('insurance-form');
```

## Event System

The form fires a custom event when submitted:

```javascript
window.addEventListener('insuranceFormSubmitted', function(event) {
    const formData = event.detail;
    console.log('Form submitted:', formData);
    
    // Track with Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'form_submit', {
            'event_category': 'insurance',
            'event_label': 'quote_request'
        });
    }
    
    // Track with Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead');
    }
});
```

## Form Data Structure

When the form is submitted, it provides the following data:

```javascript
{
    email: "user@example.com",
    domain: "example.com",
    coverageAmount: "5 lakhs",
    timestamp: "2024-01-15T10:30:00.000Z"
}
```

## Coverage Amount Options

The form includes the following coverage options:
- 1 lakh
- 2 lakhs
- 3 lakhs
- 5 lakhs
- 10 lakhs
- 25 lakhs
- 50 lakhs
- 1 crore

## Validation Rules

### Email Validation
- Must be a valid email format
- Required field

### Domain Validation
- Accepts domains with or without protocol (http/https)
- Accepts domains with or without www
- Must contain at least one dot
- Required field

### Coverage Amount
- Must select one of the predefined options
- Required field

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Files Included

1. **form-snippet.html** - Standalone HTML file for testing
2. **insurance-form-cdn.js** - Main CDN script for embedding
3. **example-integration.html** - Multiple integration examples
4. **README.md** - This documentation file

## API Integration Example

Here's how you might integrate with a backend API:

```javascript
window.onInsuranceFormSubmit = async function(formData) {
    try {
        const response = await fetch('https://your-api.com/insurance-quotes', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer YOUR_API_KEY'
            },
            body: JSON.stringify({
                email: formData.email,
                domain: formData.domain,
                coverage_amount: formData.coverageAmount,
                source: 'website_form',
                submitted_at: formData.timestamp
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        console.log('Quote created:', result);
        
        // Optional: Redirect to thank you page
        // window.location.href = '/thank-you?quote_id=' + result.id;
        
    } catch (error) {
        console.error('Error submitting form:', error);
        throw error; // Re-throw to show error message to user
    }
};
```

## Styling Customization

The form uses CSS custom properties that you can override:

```css
.insurance-form-container {
    --primary-color: #ff6b35;
    --primary-hover: #e55a2b;
    --text-color: #333;
    --border-color: #e1e5e9;
    --error-color: #dc2626;
    --success-color: #10b981;
}
```

## WordPress Integration

For WordPress sites, add this to your theme's functions.php:

```php
function add_insurance_form_script() {
    wp_enqueue_script('insurance-form', 'path/to/insurance-form-cdn.js', array(), '1.0.0', true);
}
add_action('wp_enqueue_scripts', 'add_insurance_form_script');
```

Then use a shortcode or add directly to your templates:

```html
<div id="insurance-form" data-insurance-form-auto-init></div>
```

## Troubleshooting

### Form Not Appearing
- Check that the container element ID matches the initialization call
- Ensure the script is loaded before calling `init()`
- Check browser console for JavaScript errors

### Validation Not Working
- Ensure form fields have the correct IDs
- Check that the form handler is properly initialized
- Verify no CSS conflicts are hiding error messages

### Custom Callback Not Firing
- Make sure `window.onInsuranceFormSubmit` is defined before initializing the form
- Check that the function returns a Promise for async operations
- Look for JavaScript errors in the browser console

## License

This form snippet is provided as-is for integration into websites. Feel free to modify and customize according to your needs.

## Support

For questions or issues, please check the example files or create an issue in your project repository.
