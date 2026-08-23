function buildNode(node, parent) {
    if (node.category !== undefined) {
        const details = document.createElement('details');
        if (node.open) details.open = true;

        const summary = document.createElement('summary');
        summary.textContent = node.category;
        details.appendChild(summary);

        (node.children || []).forEach(child => buildNode(child, details));
        parent.appendChild(details);
    } else {
        const a = document.createElement('a');
        a.className = 'link-accent';
        a.href = node.url;
        a.target = '_blank';
        a.textContent = node.name;
        if (node.description) a.title = node.description;
        parent.appendChild(a);
    }
}

fetch('projects.json')
    .then(r => r.json())
    .then(data => {
        const container = document.getElementById('container-projects');
        const button = document.getElementById('show-hide-button-projects');
        const fragment = document.createDocumentFragment();
        data.forEach(node => buildNode(node, fragment));
        container.insertBefore(fragment, button);
    });
