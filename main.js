class ConceptCard extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        this.render();
    }

    render() {
        const title = this.getAttribute('title') || 'Concept';
        const description = this.getAttribute('description') || '';
        const icon = this.getAttribute('icon') || '💡';
        const trend = this.getAttribute('trend');

        const shadow = this.shadowRoot;
        shadow.innerHTML = `
            <style>
                :host {
                    display: block;
                }
                .card {
                    background: #181a20;
                    border: 1px solid #2b2f36;
                    border-radius: 16px;
                    padding: 2rem;
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    height: 100%;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    position: relative;
                    overflow: hidden;
                }
                .card:hover {
                    transform: translateY(-8px);
                    border-color: #fcd535;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
                }
                .icon {
                    font-size: 2.5rem;
                    margin-bottom: 1.5rem;
                }
                h3 {
                    color: #fff;
                    font-size: 1.5rem;
                    margin-bottom: 1rem;
                    font-family: 'Inter', sans-serif;
                }
                p {
                    color: #848e9c;
                    font-size: 1rem;
                    line-height: 1.6;
                    margin: 0;
                }
                .trend-indicator {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    font-size: 0.8rem;
                    font-weight: bold;
                    padding: 0.25rem 0.75rem;
                    border-radius: 20px;
                }
                .trend-up {
                    background: rgba(14, 203, 129, 0.1);
                    color: #0ecb81;
                }
                .trend-down {
                    background: rgba(246, 70, 93, 0.1);
                    color: #f6465d;
                }
            </style>
            <div class="card">
                ${trend ? `<div class="trend-indicator trend-${trend}">${trend.toUpperCase()}</div>` : ''}
                <div class="icon">${icon}</div>
                <h3>${title}</h3>
                <p>${description}</p>
            </div>
        `;
    }
}

customElements.define('concept-card', ConceptCard);

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
