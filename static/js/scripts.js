const contentDir = 'contents/';
const configFile = 'config.yml';
const allowedUrlProtocols = ['http:', 'https:', 'mailto:', 'tel:'];

function checkResponse(response) {
    if (!response.ok) {
        throw new Error(`${response.status} ${response.statusText}: ${response.url}`);
    }
    return response;
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value == null ? '' : String(value);
    }
}

function createIcon(name) {
    const icon = document.createElement('i');
    icon.className = `bi ${name}`;
    icon.setAttribute('aria-hidden', 'true');
    return icon;
}

function createLink(item, className = '') {
    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.label;
    if (className) {
        link.className = className;
    }
    if (item.external) {
        link.target = '_blank';
        link.rel = item.rel || 'noopener noreferrer';
    }
    return link;
}

function createIconLink(item, className, icon, iconPosition = 'before') {
    const link = createLink(item, className);
    link.textContent = '';
    if (iconPosition === 'after') {
        link.append(document.createTextNode(`${item.label} `), createIcon(icon));
    } else {
        link.append(createIcon(icon), document.createTextNode(` ${item.label}`));
    }
    return link;
}

function applyHero(hero, cv) {
    setText('hero-eyebrow', hero.eyebrow);
    document.getElementById('hero-name').innerHTML = hero.name || '';
    setText('hero-role', hero.role);
    setText('hero-affiliation', hero.affiliation);
    setText('hero-summary', hero.summary);
    document.getElementById('hero-summary').hidden = hero.summary == null || hero.summary === '';

    document.getElementById('top-section').style.backgroundImage = `url("${hero.background}")`;
    const photo = document.getElementById('hero-photo');
    photo.src = hero.photo;
    photo.alt = hero['photo-alt'] || '';

    const actions = document.getElementById('hero-actions');
    const cvButton = createIconLink(
        { label: cv['button-label'], href: cv.path, external: true },
        'btn btn-cv',
        'bi-file-earmark-person'
    );
    const researchButton = createIconLink(
        { label: hero['research-button-label'], href: hero['research-button-href'] },
        'btn btn-research',
        'bi-arrow-down',
        'after'
    );
    actions.replaceChildren(cvButton, researchButton);

    const profileLinks = (hero['academic-links'] || []).map(item => {
        if (!item.icon) {
            return createLink(item);
        }
        return createIconLink(item, '', item.icon);
    });
    document.getElementById('hero-links').replaceChildren(...profileLinks);
}

function renderNavigation(sections, cv) {
    const items = sections.filter(section => section.nav).map(section => {
        const listItem = document.createElement('li');
        listItem.className = 'nav-item';
        const link = createLink({ label: section.nav, href: section.href || `#${section.id}` }, 'nav-link');
        listItem.appendChild(link);
        return listItem;
    });

    const cvItem = document.createElement('li');
    cvItem.className = 'nav-item';
    cvItem.appendChild(createIconLink(
        { label: cv['nav-label'], href: cv.path, external: true },
        'nav-link nav-cv',
        'bi-box-arrow-up-right',
        'after'
    ));
    items.push(cvItem);

    document.getElementById('navbar-items').replaceChildren(...items);
}

function renderSections(sections) {
    const sectionElements = sections.map(section => {
        const sectionElement = document.createElement('section');
        sectionElement.className = `site-section ${section.style || 'section-light'}`;
        sectionElement.id = section.id;
        sectionElement.setAttribute('aria-labelledby', `${section.id}-heading`);

        const container = document.createElement('div');
        container.className = 'container px-4 px-lg-5';
        const header = document.createElement('header');
        header.className = 'section-header';
        const heading = document.createElement('h2');
        heading.id = `${section.id}-heading`;
        if (section.icon) {
            heading.appendChild(createIcon(section.icon));
        }
        heading.appendChild(document.createTextNode(section.title || section.id.toUpperCase()));

        const body = document.createElement('div');
        body.className = 'main-body';
        body.id = `${section.id}-md`;

        header.appendChild(heading);
        container.append(header, body);
        sectionElement.appendChild(container);
        return sectionElement;
    });

    document.getElementById('sections').replaceChildren(...sectionElements);
}

function renderFooter(footer, cv) {
    document.getElementById('copyright-text').innerHTML = footer.copyright || '';
    const links = [];
    (footer.links || []).forEach((item, index) => {
        if (index > 0) {
            const separator = document.createElement('span');
            separator.setAttribute('aria-hidden', 'true');
            separator.textContent = '·';
            links.push(separator);
        }
        const linkItem = item.cv ? { ...item, label: cv['footer-label'], href: cv.path } : item;
        links.push(createLink(linkItem));
    });
    document.getElementById('footer-links').replaceChildren(...links);
}

function sanitizeMarkdownHtml(html) {
    const template = document.createElement('template');
    template.innerHTML = html;

    template.content.querySelectorAll('script, style, iframe, object, embed, link, meta, base, form, input, button').forEach(node => {
        node.remove();
    });

    template.content.querySelectorAll('*').forEach(node => {
        [...node.attributes].forEach(attribute => {
            const name = attribute.name.toLowerCase();
            const value = attribute.value.trim();
            if (name.startsWith('on')) {
                node.removeAttribute(attribute.name);
                return;
            }
            if (['href', 'src'].includes(name)) {
                try {
                    const url = new URL(value, window.location.href);
                    if (!allowedUrlProtocols.includes(url.protocol)) {
                        node.removeAttribute(attribute.name);
                    }
                } catch {
                    node.removeAttribute(attribute.name);
                }
            }
        });
    });

    return template.innerHTML;
}

function loadMarkdownSection(name) {
    return fetch(`${contentDir}${name}.md`, { cache: 'no-store' })
        .then(checkResponse)
        .then(response => response.text())
        .then(markdown => {
            const target = document.getElementById(`${name}-md`);
            if (!target) {
                throw new Error(`Missing section container: ${name}`);
            }
            target.innerHTML = sanitizeMarkdownHtml(marked.parse(markdown));
        })
        .catch(error => {
            console.error(`Unable to load ${name}:`, error);
            const target = document.getElementById(`${name}-md`);
            if (target) {
                target.innerHTML = '<p class="content-error">This section could not be loaded. Please refresh the page or try again later.</p>';
            }
        });
}

function activateScrollSpy() {
    if (document.getElementById('mainNav')) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            offset: 80
        });
    }
}

function bindResponsiveNavbar() {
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
}

function finishLoading() {
    const scrollSpy = bootstrap.ScrollSpy.getInstance(document.body);
    if (scrollSpy) {
        scrollSpy.refresh();
    }

    // Dynamic content needs a second pass for direct links to section and publication anchors.
    if (window.location.hash) {
        const hashTarget = document.getElementById(window.location.hash.slice(1));
        if (hashTarget) {
            setTimeout(() => hashTarget.scrollIntoView({ block: 'start' }), 100);
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    marked.use({ mangle: false, headerIds: false });

    fetch(contentDir + configFile, { cache: 'no-store' })
        .then(checkResponse)
        .then(response => response.text())
        .then(text => {
            const config = jsyaml.load(text) || {};
            const sections = Array.isArray(config.sections) ? config.sections : [];
            const cv = config.cv || {};

            document.title = config.title || '';
            setText('page-top-title', config['page-top-title']);
            applyHero(config.hero || {}, cv);
            renderNavigation(sections, cv);
            renderSections(sections);
            renderFooter(config.footer || {}, cv);
            bindResponsiveNavbar();
            activateScrollSpy();

            return Promise.all(sections.map(section => loadMarkdownSection(section.id)));
        })
        .then(finishLoading)
        .catch(error => {
            console.error('Unable to load site configuration:', error);
            document.getElementById('sections').innerHTML =
                '<p class="content-error">The page content could not be loaded. Please refresh the page or try again later.</p>';
        });
});
