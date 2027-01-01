// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="index.html"><strong aria-hidden="true">1.</strong> Cybercore master documentation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="architecture.html"><strong aria-hidden="true">2.</strong> Architecture and product map</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="operations.html"><strong aria-hidden="true">3.</strong> Updater operations</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="tui.html"><strong aria-hidden="true">4.</strong> Updater TUI</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="control-panel.html"><strong aria-hidden="true">5.</strong> Updater Control Panel</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="themes.html"><strong aria-hidden="true">6.</strong> Themes and assets</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="recovery-validation.html"><strong aria-hidden="true">7.</strong> Recovery and validation</a></span></li><li class="chapter-item expanded "><li class="part-title">Updater fleet</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cyberdesk/index.html"><strong aria-hidden="true">8.</strong> cyberdesk</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cyberdeck-hub/index.html"><strong aria-hidden="true">9.</strong> cyberdeck-hub</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cyberdeck-hub-cli/index.html"><strong aria-hidden="true">10.</strong> cyberdeck-hub-cli</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cyberterm/index.html"><strong aria-hidden="true">11.</strong> cyberterm</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cyberplug/index.html"><strong aria-hidden="true">12.</strong> cyberplug</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/omniscient/index.html"><strong aria-hidden="true">13.</strong> omniscient</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cybermeta/index.html"><strong aria-hidden="true">14.</strong> cybermeta</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cybervault/index.html"><strong aria-hidden="true">15.</strong> cybervault</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/theme-studio/index.html"><strong aria-hidden="true">16.</strong> theme-studio</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/cyberdeck-hub-themes/index.html"><strong aria-hidden="true">17.</strong> cyberdeck-hub-themes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/dwcode-favicons-themes/index.html"><strong aria-hidden="true">18.</strong> dwcode-favicons-themes</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="updater/dwcode-themes/index.html"><strong aria-hidden="true">19.</strong> dwcode-themes</a></span></li><li class="chapter-item expanded "><li class="part-title">Other projects</li></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/ghostport/index.html"><strong aria-hidden="true">20.</strong> GhostPort</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/ghostport/setup.html"><strong aria-hidden="true">20.1.</strong> Connect two machines</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/ghostport/links.html"><strong aria-hidden="true">20.2.</strong> Links</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/ghostport/running.html"><strong aria-hidden="true">20.3.</strong> Run and manage it</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/ghostport/security.html"><strong aria-hidden="true">20.4.</strong> Security and troubleshooting</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/index.html"><strong aria-hidden="true">21.</strong> BetterJS</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/getting-started.html"><strong aria-hidden="true">21.1.</strong> Getting started</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/concepts.html"><strong aria-hidden="true">21.2.</strong> Core concepts</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/index.html"><strong aria-hidden="true">21.3.</strong> Packages</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/result.html"><strong aria-hidden="true">21.3.1.</strong> @betterjs-dev/result</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/validation.html"><strong aria-hidden="true">21.3.2.</strong> @betterjs-dev/validation</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/datetime.html"><strong aria-hidden="true">21.3.3.</strong> @betterjs-dev/datetime</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/types.html"><strong aria-hidden="true">21.3.4.</strong> @betterjs-dev/types</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/immutable.html"><strong aria-hidden="true">21.3.5.</strong> @betterjs-dev/immutable</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/core.html"><strong aria-hidden="true">21.3.6.</strong> @betterjs-dev/core</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/utils.html"><strong aria-hidden="true">21.3.7.</strong> @betterjs-dev/utils</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/collections.html"><strong aria-hidden="true">21.3.8.</strong> @betterjs-dev/collections</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/async.html"><strong aria-hidden="true">21.3.9.</strong> @betterjs-dev/async</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/http.html"><strong aria-hidden="true">21.3.10.</strong> @betterjs-dev/http</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/packages/handler.html"><strong aria-hidden="true">21.3.11.</strong> @betterjs-dev/handler</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/index.html"><strong aria-hidden="true">21.4.</strong> Recipes</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/config-file.html"><strong aria-hidden="true">21.4.1.</strong> Read a config file that might be broken</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/api-payload.html"><strong aria-hidden="true">21.4.2.</strong> Validate an API request and report every problem</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/call-api.html"><strong aria-hidden="true">21.4.3.</strong> Call an API without try/catch</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/api-route.html"><strong aria-hidden="true">21.4.4.</strong> Write an API route without try/catch</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/fetch-retry.html"><strong aria-hidden="true">21.4.5.</strong> Fetch with retries and a timeout</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/batch-limit.html"><strong aria-hidden="true">21.4.6.</strong> Process many items, a few at a time, and keep every failure</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/standard-schema.html"><strong aria-hidden="true">21.4.7.</strong> Use a schema from another library</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/group-totals.html"><strong aria-hidden="true">21.4.8.</strong> Group and total records</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/nested-state.html"><strong aria-hidden="true">21.4.9.</strong> Update nested state without changing the original</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/dates.html"><strong aria-hidden="true">21.4.10.</strong> Work out a monthly renewal date</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/exhaustive-switch.html"><strong aria-hidden="true">21.4.11.</strong> Make a switch fail to compile when a case is missing</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/recipes/typed-events.html"><strong aria-hidden="true">21.4.12.</strong> Typed events</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/migrate/index.html"><strong aria-hidden="true">21.5.</strong> Migration guides</a></span><ol class="section"><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/migrate/try-catch.html"><strong aria-hidden="true">21.5.1.</strong> From try/catch to Result</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/migrate/zod.html"><strong aria-hidden="true">21.5.2.</strong> From zod to BetterJS validation</a></span></li></ol><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/choosing.html"><strong aria-hidden="true">21.6.</strong> Choosing BetterJS</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/stability.html"><strong aria-hidden="true">21.7.</strong> Stability promise</a></span></li><li class="chapter-item expanded "><span class="chapter-link-wrapper"><a href="other/betterjs/contributing.html"><strong aria-hidden="true">21.8.</strong> Contributing</a></span></li></ol></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split('#')[0].split('?')[0];
        if (current_page.endsWith('/')) {
            current_page += 'index.html';
        }
        const links = Array.prototype.slice.call(this.querySelectorAll('a'));
        const l = links.length;
        for (let i = 0; i < l; ++i) {
            const link = links[i];
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The 'index' page is supposed to alias the first chapter in the book.
            // Check both with and without the '.html' suffix to be robust against pretty URLs
            if (link.href.replace(/\.html$/, '') === current_page.replace(/\.html$/, '')
                || i === 0
                && path_to_root === ''
                && current_page.endsWith('/index.html')) {
                link.classList.add('active');
                let parent = link.parentElement;
                while (parent) {
                    if (parent.tagName === 'LI' && parent.classList.contains('chapter-item')) {
                        parent.classList.add('expanded');
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', e => {
            if (e.target.tagName === 'A') {
                const clientRect = e.target.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                sessionStorage.setItem('sidebar-scroll-offset', clientRect.top - sidebarRect.top);
            }
        }, { passive: true });
        const sidebarScrollOffset = sessionStorage.getItem('sidebar-scroll-offset');
        sessionStorage.removeItem('sidebar-scroll-offset');
        if (sidebarScrollOffset !== null) {
            // preserve sidebar scroll position when navigating via links within sidebar
            const activeSection = this.querySelector('.active');
            if (activeSection) {
                const clientRect = activeSection.getBoundingClientRect();
                const sidebarRect = this.getBoundingClientRect();
                const currentOffset = clientRect.top - sidebarRect.top;
                this.scrollTop += currentOffset - parseFloat(sidebarScrollOffset);
            }
        } else {
            // scroll sidebar to current active section when navigating via
            // 'next/previous chapter' buttons
            const activeSection = document.querySelector('#mdbook-sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        const sidebarAnchorToggles = document.querySelectorAll('.chapter-fold-toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(el => {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define('mdbook-sidebar-scrollbox', MDBookSidebarScrollbox);


// ---------------------------------------------------------------------------
// Support for dynamically adding headers to the sidebar.

(function() {
    // This is used to detect which direction the page has scrolled since the
    // last scroll event.
    let lastKnownScrollPosition = 0;
    // This is the threshold in px from the top of the screen where it will
    // consider a header the "current" header when scrolling down.
    const defaultDownThreshold = 150;
    // Same as defaultDownThreshold, except when scrolling up.
    const defaultUpThreshold = 300;
    // The threshold is a virtual horizontal line on the screen where it
    // considers the "current" header to be above the line. The threshold is
    // modified dynamically to handle headers that are near the bottom of the
    // screen, and to slightly offset the behavior when scrolling up vs down.
    let threshold = defaultDownThreshold;
    // This is used to disable updates while scrolling. This is needed when
    // clicking the header in the sidebar, which triggers a scroll event. It
    // is somewhat finicky to detect when the scroll has finished, so this
    // uses a relatively dumb system of disabling scroll updates for a short
    // time after the click.
    let disableScroll = false;
    // Array of header elements on the page.
    let headers;
    // Array of li elements that are initially collapsed headers in the sidebar.
    // I'm not sure why eslint seems to have a false positive here.
    // eslint-disable-next-line prefer-const
    let headerToggles = [];
    // This is a debugging tool for the threshold which you can enable in the console.
    let thresholdDebug = false;

    // Updates the threshold based on the scroll position.
    function updateThreshold() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;

        // The number of pixels below the viewport, at most documentHeight.
        // This is used to push the threshold down to the bottom of the page
        // as the user scrolls towards the bottom.
        const pixelsBelow = Math.max(0, documentHeight - (scrollTop + windowHeight));
        // The number of pixels above the viewport, at least defaultDownThreshold.
        // Similar to pixelsBelow, this is used to push the threshold back towards
        // the top when reaching the top of the page.
        const pixelsAbove = Math.max(0, defaultDownThreshold - scrollTop);
        // How much the threshold should be offset once it gets close to the
        // bottom of the page.
        const bottomAdd = Math.max(0, windowHeight - pixelsBelow - defaultDownThreshold);
        let adjustedBottomAdd = bottomAdd;

        // Adjusts bottomAdd for a small document. The calculation above
        // assumes the document is at least twice the windowheight in size. If
        // it is less than that, then bottomAdd needs to be shrunk
        // proportional to the difference in size.
        if (documentHeight < windowHeight * 2) {
            const maxPixelsBelow = documentHeight - windowHeight;
            const t = 1 - pixelsBelow / Math.max(1, maxPixelsBelow);
            const clamp = Math.max(0, Math.min(1, t));
            adjustedBottomAdd *= clamp;
        }

        let scrollingDown = true;
        if (scrollTop < lastKnownScrollPosition) {
            scrollingDown = false;
        }

        if (scrollingDown) {
            // When scrolling down, move the threshold up towards the default
            // downwards threshold position. If near the bottom of the page,
            // adjustedBottomAdd will offset the threshold towards the bottom
            // of the page.
            const amountScrolledDown = scrollTop - lastKnownScrollPosition;
            const adjustedDefault = defaultDownThreshold + adjustedBottomAdd;
            threshold = Math.max(adjustedDefault, threshold - amountScrolledDown);
        } else {
            // When scrolling up, move the threshold down towards the default
            // upwards threshold position. If near the bottom of the page,
            // quickly transition the threshold back up where it normally
            // belongs.
            const amountScrolledUp = lastKnownScrollPosition - scrollTop;
            const adjustedDefault = defaultUpThreshold - pixelsAbove
                + Math.max(0, adjustedBottomAdd - defaultDownThreshold);
            threshold = Math.min(adjustedDefault, threshold + amountScrolledUp);
        }

        if (documentHeight <= windowHeight) {
            threshold = 0;
        }

        if (thresholdDebug) {
            const id = 'mdbook-threshold-debug-data';
            let data = document.getElementById(id);
            if (data === null) {
                data = document.createElement('div');
                data.id = id;
                data.style.cssText = `
                    position: fixed;
                    top: 50px;
                    right: 10px;
                    background-color: 0xeeeeee;
                    z-index: 9999;
                    pointer-events: none;
                `;
                document.body.appendChild(data);
            }
            data.innerHTML = `
                <table>
                  <tr><td>documentHeight</td><td>${documentHeight.toFixed(1)}</td></tr>
                  <tr><td>windowHeight</td><td>${windowHeight.toFixed(1)}</td></tr>
                  <tr><td>scrollTop</td><td>${scrollTop.toFixed(1)}</td></tr>
                  <tr><td>pixelsAbove</td><td>${pixelsAbove.toFixed(1)}</td></tr>
                  <tr><td>pixelsBelow</td><td>${pixelsBelow.toFixed(1)}</td></tr>
                  <tr><td>bottomAdd</td><td>${bottomAdd.toFixed(1)}</td></tr>
                  <tr><td>adjustedBottomAdd</td><td>${adjustedBottomAdd.toFixed(1)}</td></tr>
                  <tr><td>scrollingDown</td><td>${scrollingDown}</td></tr>
                  <tr><td>threshold</td><td>${threshold.toFixed(1)}</td></tr>
                </table>
            `;
            drawDebugLine();
        }

        lastKnownScrollPosition = scrollTop;
    }

    function drawDebugLine() {
        if (!document.body) {
            return;
        }
        const id = 'mdbook-threshold-debug-line';
        const existingLine = document.getElementById(id);
        if (existingLine) {
            existingLine.remove();
        }
        const line = document.createElement('div');
        line.id = id;
        line.style.cssText = `
            position: fixed;
            top: ${threshold}px;
            left: 0;
            width: 100vw;
            height: 2px;
            background-color: red;
            z-index: 9999;
            pointer-events: none;
        `;
        document.body.appendChild(line);
    }

    function mdbookEnableThresholdDebug() {
        thresholdDebug = true;
        updateThreshold();
        drawDebugLine();
    }

    window.mdbookEnableThresholdDebug = mdbookEnableThresholdDebug;

    // Updates which headers in the sidebar should be expanded. If the current
    // header is inside a collapsed group, then it, and all its parents should
    // be expanded.
    function updateHeaderExpanded(currentA) {
        // Add expanded to all header-item li ancestors.
        let current = currentA.parentElement;
        while (current) {
            if (current.tagName === 'LI' && current.classList.contains('header-item')) {
                current.classList.add('expanded');
            }
            current = current.parentElement;
        }
    }

    // Updates which header is marked as the "current" header in the sidebar.
    // This is done with a virtual Y threshold, where headers at or below
    // that line will be considered the current one.
    function updateCurrentHeader() {
        if (!headers || !headers.length) {
            return;
        }

        // Reset the classes, which will be rebuilt below.
        const els = document.getElementsByClassName('current-header');
        for (const el of els) {
            el.classList.remove('current-header');
        }
        for (const toggle of headerToggles) {
            toggle.classList.remove('expanded');
        }

        // Find the last header that is above the threshold.
        let lastHeader = null;
        for (const header of headers) {
            const rect = header.getBoundingClientRect();
            if (rect.top <= threshold) {
                lastHeader = header;
            } else {
                break;
            }
        }
        if (lastHeader === null) {
            lastHeader = headers[0];
            const rect = lastHeader.getBoundingClientRect();
            const windowHeight = window.innerHeight;
            if (rect.top >= windowHeight) {
                return;
            }
        }

        // Get the anchor in the summary.
        const href = '#' + lastHeader.id;
        const a = [...document.querySelectorAll('.header-in-summary')]
            .find(element => element.getAttribute('href') === href);
        if (!a) {
            return;
        }

        a.classList.add('current-header');

        updateHeaderExpanded(a);
    }

    // Updates which header is "current" based on the threshold line.
    function reloadCurrentHeader() {
        if (disableScroll) {
            return;
        }
        updateThreshold();
        updateCurrentHeader();
    }


    // When clicking on a header in the sidebar, this adjusts the threshold so
    // that it is located next to the header. This is so that header becomes
    // "current".
    function headerThresholdClick(event) {
        // See disableScroll description why this is done.
        disableScroll = true;
        setTimeout(() => {
            disableScroll = false;
        }, 100);
        // requestAnimationFrame is used to delay the update of the "current"
        // header until after the scroll is done, and the header is in the new
        // position.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                // Closest is needed because if it has child elements like <code>.
                const a = event.target.closest('a');
                const href = a.getAttribute('href');
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    threshold = targetElement.getBoundingClientRect().bottom;
                    updateCurrentHeader();
                }
            });
        });
    }

    // Takes the nodes from the given head and copies them over to the
    // destination, along with some filtering.
    function filterHeader(source, dest) {
        const clone = source.cloneNode(true);
        clone.querySelectorAll('mark').forEach(mark => {
            mark.replaceWith(...mark.childNodes);
        });
        dest.append(...clone.childNodes);
    }

    // Scans page for headers and adds them to the sidebar.
    document.addEventListener('DOMContentLoaded', function() {
        const activeSection = document.querySelector('#mdbook-sidebar .active');
        if (activeSection === null) {
            return;
        }

        const main = document.getElementsByTagName('main')[0];
        headers = Array.from(main.querySelectorAll('h2, h3, h4, h5, h6'))
            .filter(h => h.id !== '' && h.children.length && h.children[0].tagName === 'A');

        if (headers.length === 0) {
            return;
        }

        // Build a tree of headers in the sidebar.

        const stack = [];

        const firstLevel = parseInt(headers[0].tagName.charAt(1));
        for (let i = 1; i < firstLevel; i++) {
            const ol = document.createElement('ol');
            ol.classList.add('section');
            if (stack.length > 0) {
                stack[stack.length - 1].ol.appendChild(ol);
            }
            stack.push({level: i + 1, ol: ol});
        }

        // The level where it will start folding deeply nested headers.
        const foldLevel = 3;

        for (let i = 0; i < headers.length; i++) {
            const header = headers[i];
            const level = parseInt(header.tagName.charAt(1));

            const currentLevel = stack[stack.length - 1].level;
            if (level > currentLevel) {
                // Begin nesting to this level.
                for (let nextLevel = currentLevel + 1; nextLevel <= level; nextLevel++) {
                    const ol = document.createElement('ol');
                    ol.classList.add('section');
                    const last = stack[stack.length - 1];
                    const lastChild = last.ol.lastChild;
                    // Handle the case where jumping more than one nesting
                    // level, which doesn't have a list item to place this new
                    // list inside of.
                    if (lastChild) {
                        lastChild.appendChild(ol);
                    } else {
                        last.ol.appendChild(ol);
                    }
                    stack.push({level: nextLevel, ol: ol});
                }
            } else if (level < currentLevel) {
                while (stack.length > 1 && stack[stack.length - 1].level > level) {
                    stack.pop();
                }
            }

            const li = document.createElement('li');
            li.classList.add('header-item');
            li.classList.add('expanded');
            if (level < foldLevel) {
                li.classList.add('expanded');
            }
            const span = document.createElement('span');
            span.classList.add('chapter-link-wrapper');
            const a = document.createElement('a');
            span.appendChild(a);
            a.href = '#' + header.id;
            a.classList.add('header-in-summary');
            filterHeader(header.children[0], a);
            a.addEventListener('click', headerThresholdClick);
            const nextHeader = headers[i + 1];
            if (nextHeader !== undefined) {
                const nextLevel = parseInt(nextHeader.tagName.charAt(1));
                if (nextLevel > level && level >= foldLevel) {
                    const toggle = document.createElement('a');
                    toggle.classList.add('chapter-fold-toggle');
                    toggle.classList.add('header-toggle');
                    toggle.addEventListener('click', () => {
                        li.classList.toggle('expanded');
                    });
                    const toggleDiv = document.createElement('div');
                    toggleDiv.textContent = '❱';
                    toggle.appendChild(toggleDiv);
                    span.appendChild(toggle);
                    headerToggles.push(li);
                }
            }
            li.appendChild(span);

            const currentParent = stack[stack.length - 1];
            currentParent.ol.appendChild(li);
        }

        const onThisPage = document.createElement('div');
        onThisPage.classList.add('on-this-page');
        onThisPage.append(stack[0].ol);
        const activeItemSpan = activeSection.parentElement;
        activeItemSpan.after(onThisPage);
    });

    document.addEventListener('DOMContentLoaded', reloadCurrentHeader);
    document.addEventListener('scroll', reloadCurrentHeader, { passive: true });
})();

