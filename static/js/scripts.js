const contentDir = 'contents/';
const configFile = 'config.yml';
const sectionNames = ['home', 'research', 'publications', 'talks'];

function checkResponse(response) {
    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}: ${response.url}`);
    }
    return response;
}

window.addEventListener('DOMContentLoaded', () => {
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 80
        });
    }

    // Close the mobile menu after following a navigation link.
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = document.querySelectorAll('#navbarResponsive .nav-link');
    responsiveNavItems.forEach(item => {
        item.addEventListener('click', () => {
            const menuIsVisible = document.body.querySelector('#navbarResponsive.show');
            if (menuIsVisible && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Site-wide text is kept in one YAML file.
    fetch(contentDir + configFile, { cache: 'no-store' })
        .then(checkResponse)
        .then(response => response.text())
        .then(text => {
            const config = jsyaml.load(text);
            Object.entries(config).forEach(([id, value]) => {
                const element = document.getElementById(id);
                if (element) {
                    element.innerHTML = value;
                }
            });
        })
        .catch(error => console.error('Unable to load site configuration:', error));

    // Each section has one matching, human-editable Markdown file.
    marked.use({ mangle: false, headerIds: false });
    const contentLoads = sectionNames.map(name => {
        return fetch(`${contentDir}${name}.md`, { cache: 'no-store' })
            .then(checkResponse)
            .then(response => response.text())
            .then(markdown => {
                const target = document.getElementById(`${name}-md`);
                target.innerHTML = marked.parse(markdown);
            })
            .catch(error => {
                console.error(`Unable to load ${name}:`, error);
                document.getElementById(`${name}-md`).innerHTML =
                    '<p class="content-error">This section could not be loaded. Please refresh the page or try again later.</p>';
            });
    });

    Promise.all(contentLoads).then(() => {
        const scrollSpy = bootstrap.ScrollSpy.getInstance(document.body);
        if (scrollSpy) {
            scrollSpy.refresh();
        }

        // Dynamic sections need a second pass for direct links to their anchors.
        if (window.location.hash) {
            const hashTarget = document.getElementById(window.location.hash.slice(1));
            if (hashTarget) {
                setTimeout(() => hashTarget.scrollIntoView({ block: 'start' }), 100);
            }
        }
    });
});
