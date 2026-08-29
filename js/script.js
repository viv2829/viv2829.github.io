var store = document.querySelector(':root');

function setDarkMode() {
    const checkBox = document.getElementById("darkMode");

    if (checkBox.checked) {

        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");

    } else {

        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");

    }


}

window.addEventListener("DOMContentLoaded", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.documentElement.classList.add("dark");
        document.getElementById("darkMode").checked = true;

    }

});

const glow = document.getElementById("cursorGlow");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

window.addEventListener("mousemove", (e) => {

    mouseX = e.clientX;
    mouseY = e.clientY;

});

function animateGlow() {

    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;

    glow.style.left = currentX + "px";
    glow.style.top = currentY + "px";

    requestAnimationFrame(animateGlow);

}

animateGlow();

document.querySelectorAll("button,a,.chips").forEach(item => {

    item.addEventListener("mouseenter", () => {

        glow.classList.add("large");

    });

    item.addEventListener("mouseleave", () => {

        glow.classList.remove("large");

    });

});


/*

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: .15
});

reveals.forEach(section => {

    observer.observe(section);

});

*/


document.addEventListener('DOMContentLoaded', () => {

    const accordionItems =
        document.querySelectorAll('.accordionItem');
    const accordionImage = document.getElementById('accordionImage');

    const images = [
        "images/productDesign.png",
        "images/enterprise.png",
        "images/designSystem.png",
        "images/aiworkflows.png",
        "images/consumer.png",
        "images/motion.gif"
    ];

    accordionItems.forEach((item, index) => {

        const header =
            item.querySelector('.accordionHeader');

        header.addEventListener('click', () => {

            const isActive =
                item.classList.contains('active');

            accordionItems.forEach(acc => {
                acc.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
                accordionImage.src = images[index];
            }

        });

    });

});


//modal Java script



const modalBody = document.querySelector(".modalBody");

const modalContent = document.querySelector(".modalContent");

const modal = document.getElementById("productModal");

const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalImg = document.getElementById("modalImg");
const modalTags = document.getElementById("modalTags");

const chips = document.querySelectorAll(".chips");

let currentIndex = 0;


// ---------- Load Project ----------

function loadProject(index) {

    const chip = chips[index];

    modalTitle.textContent = chip.dataset.title;

    modalCategory.textContent = chip.dataset.category;

    modalDescription.innerHTML = chip.dataset.description;

    modalImg.src = chip.dataset.image;

    modalImg.alt = chip.dataset.title;

    // Tags
    modalTags.innerHTML = "";

    if (chip.dataset.tags) {

        chip.dataset.tags.split(",").forEach(tag => {

            const span = document.createElement("span");

            span.textContent = tag.trim();

            modalTags.appendChild(span);

        });

    }

    currentIndex = index;

    updateNavigationButtons();

}






// ---------- Navigation Labels ----------

function updateNavigationButtons() {

    const prevIndex = (currentIndex - 1 + chips.length) % chips.length;
    const nextIndex = (currentIndex + 1) % chips.length;

    document.getElementById("prevProject").innerHTML = `
        <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0.161041 4.61145L4.61159 0.160901C4.71465 0.0578757 4.85441 -1.77183e-07 5.00014 -1.64443e-07C5.14587 -1.51703e-07 5.28563 0.0578758 5.38869 0.160901L5.90787 0.679666C6.01065 0.782696 6.06836 0.92228 6.06836 1.0678C6.06836 1.21333 6.01065 1.35291 5.90787 1.45594L2.38069 4.99771L5.90787 8.53948C6.01065 8.64251 6.06836 8.78209 6.06836 8.92761C6.06836 9.07314 6.01065 9.21272 5.90787 9.31575L5.38911 9.8391C5.28604 9.94212 5.14628 10 5.00056 10C4.85483 10 4.71507 9.94212 4.612 9.8391L0.161041 5.38855C0.0580156 5.28549 0.000139684 5.14573 0.000139698 5C0.000139712 4.85427 0.0580156 4.71451 0.161041 4.61145Z" fill="var(--grey)"/>
</svg>


         `;

    document.getElementById("nextProject").innerHTML = `
        
        
        <svg width="7" height="10" viewBox="0 0 7 10" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M5.90732 5.38855L1.45677 9.8391C1.35371 9.94212 1.21395 10 1.06822 10C0.922492 10 0.78273 9.94212 0.679666 9.8391L0.160484 9.32033C0.0577134 9.2173 -1.0101e-06 9.07772 -9.93908e-07 8.9322C-9.77716e-07 8.78667 0.0577135 8.64709 0.160484 8.54406L3.68767 5.00229L0.160485 1.46052C0.0577143 1.35749 -1.3552e-07 1.21791 -1.19327e-07 1.07239C-1.03134e-07 0.926863 0.0577143 0.78728 0.160485 0.68425L0.67925 0.160902C0.782314 0.057876 0.922076 1.02602e-07 1.0678 1.18817e-07C1.21353 1.35033e-07 1.35329 0.057876 1.45636 0.160902L5.90732 4.61145C6.01034 4.71451 6.06822 4.85427 6.06822 5C6.06822 5.14573 6.01034 5.28549 5.90732 5.38855Z" fill="var(--grey)"/>
</svg>



    `;
}




// ---------- Open Modal ----------

chips.forEach((chip, index) => {

    chip.addEventListener("click", () => {

        loadProject(index);

        modal.classList.add("show");

    });

});


// ---------- Close ----------

document.querySelector(".closeModal").addEventListener("click", () => {

    modal.classList.remove("show");

});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.classList.remove("show");

    }

});


// ---------- Next ----------

document.getElementById("nextProject").addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= chips.length) {

        currentIndex = 0;

    }

    loadProject(currentIndex);
    //reset scroll postion
    modalBody.scrollTop = 0;

});


// ---------- Previous ----------

document.getElementById("prevProject").addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = chips.length - 1;

    }

    loadProject(currentIndex);
    //reset scroll postion
    modalBody.scrollTop = 0;

});


// ---------- Keyboard ----------

document.addEventListener("keydown", (e) => {

    if (!modal.classList.contains("show")) return;

    if (e.key === "Escape") {

        modal.classList.remove("show");

    }

    if (e.key === "ArrowRight") {

        document.getElementById("nextProject").click();

    }

    if (e.key === "ArrowLeft") {

        document.getElementById("prevProject").click();

    }

});

modalBody.addEventListener("scroll", () => {

    if (modalBody.scrollTop > 20) {

        modalContent.classList.add("reading");


    } else {

        modalContent.classList.remove("reading");

    }

});










//drawer menu

const menu = document.querySelector(".hamburgerMenu");
const drawer = document.querySelector(".drawer");
const hamburger = document.querySelector(".hamburgerIcon");
const drawerClose = document.querySelector(".drawerCloseIcon");

menu.addEventListener("click", () => {

    drawer.classList.toggle("active");

    hamburger.classList.toggle("hide");
    drawerClose.classList.toggle("show");

});




const images = document.querySelectorAll(".modalImage, .container, .containerCaseStudy ");

images.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const img = card.querySelector("img, svg");

        const rect = card.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        img.style.transformOrigin = `${x}% ${y}%`;

    });

});


//designSystem

const cards = document.querySelectorAll(".spreadCard");

const title = document.getElementById("componentTitle");

const desc = document.getElementById("componentDesc");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        title.textContent = card.dataset.title;

        desc.textContent = card.dataset.desc;

    });

});


const colors = [
    "#BCCCD9",
    "#DFDFDF",
    "#E4F2FF",
    "#BCCCD9",
    "#FEF0FF",
    "#E1F9E1"
];

document.querySelectorAll(".containerCaseStudy").forEach(card => {

    const color = colors[Math.floor(Math.random() * colors.length)];

    card.style.backgroundColor = color;

});


//playground
//fontsizeselector


const playground = document.getElementById("playground");

const fontSizeClasses = [
    "fontSizeXS",
    "fontSizeS",
    "fontSizeM",
    "fontSizeL",
    "fontSizeXL"
];

const fontSizeSlider = document.getElementById("fontSizeSlider");

fontSizeSlider.addEventListener("input", () => {

    // Remove previous font-size class
    playground.classList.remove(
        "fontSizeXS",
        "fontSizeS",
        "fontSizeM",
        "fontSizeL",
        "fontSizeXL"
    );

    // Add selected class
    playground.classList.add(
        fontSizeClasses[fontSizeSlider.value]
    );

});

//smoothness

const smoothnessClasses = [
    "PLSmoothnessXS",
    "PLSmoothnessS",
    "PLSmoothnessM",
    "PLSmoothnessL",
    "PLSmoothnessXL"
];

const smoothnessSlider =
    document.getElementById("smoothnessSlider");

smoothnessSlider.addEventListener("input", () => {

    playground.classList.remove(
        "PLSmoothnessXS",
        "PLSmoothnessS",
        "PLSmoothnessM",
        "PLSmoothnessL",
        "PLSmoothnessXL"
    );

    playground.classList.add(
        smoothnessClasses[smoothnessSlider.value]
    );

});


//density

const densityClasses = [
    "PLDensityXS",
    "PLDensityS",
    "PLDensityM",
    "PLDensityL",
    "PLDensityXL"
];

const densitySlider =
    document.getElementById("densitySlider");

densitySlider.addEventListener("input", () => {

    playground.classList.remove(
        "PLDensityXS",
        "PLDensityS",
        "PLDensityM",
        "PLDensityL",
        "PLDensityXL"
    );

    playground.classList.add(
        densityClasses[densitySlider.value]
    );

});


//colors




const colorControls = [
    "PLprimaryColor",
    "PLsecondaryColor",
    "PLbackground",
    "PLsecondaryBackground",
    "PLprimaryCard",
    "PLborder",
    "PLdarkest",
    "PLdark",
    "PLdetails"
];

colorControls.forEach((colorName) => {

    const picker = document.getElementById(`${colorName}Picker`);
    const input = document.getElementById(colorName);

    if (!picker || !input) return;


    // -------------------------
    // Color picker → HEX input
    // -------------------------

    picker.addEventListener("input", () => {

        const color = picker.value.toUpperCase();

        input.value = color;

        playground.style.setProperty(
            `--${colorName}`,
            color
        );
    });


    // -------------------------
    // HEX input → Color picker
    // -------------------------

    input.addEventListener("input", () => {

        let value = input.value.trim();

        // Add # automatically
        if (!value.startsWith("#")) {
            value = "#" + value;
        }

        // Only update when valid 6-digit HEX
        if (/^#[0-9A-Fa-f]{6}$/.test(value)) {

            value = value.toUpperCase();

            picker.value = value;
            input.value = value;

            playground.style.setProperty(
                `--${colorName}`,
                value
            );
        }
    });

});


//export design.md



const exportButton = document.getElementById("exportDesign");



// =====================================================
// DESIGN SYSTEM CONFIGURATION
// =====================================================

const designSystem = {

    colors: {
        "--PLprimaryColor": {
            name: "Primary Color",
            usage: "Primary actions, important interactions and visual emphasis."
        },

        "--PLsecondaryColor": {
            name: "Secondary Color",
            usage: "Secondary actions, accents and supporting emphasis."
        },

        "--PLbackground": {
            name: "Background",
            usage: "Main application and page background."
        },

        "--PLsecondaryBackground": {
            name: "Secondary Background",
            usage: "Secondary surfaces, controls and supporting areas."
        },

        "--PLprimaryCard": {
            name: "Primary Card",
            usage: "Primary card and elevated surface background."
        },

        "--PLborder": {
            name: "Border",
            usage: "Borders, dividers and component boundaries."
        },

        "--PLdarkest": {
            name: "Headings",
            usage: "Primary headings and high-emphasis text."
        },

        "--PLdark": {
            name: "Subheadings",
            usage: "Secondary headings and medium-emphasis text."
        },

        "--PLdetails": {
            name: "Body & Captions",
            usage: "Body copy, descriptions, metadata and captions."
        }
    },


    typography: {
        "--primaryHeading": "Primary Heading",
        "--secondaryHeading": "Secondary Heading",
        "--header": "Header",
        "--detail": "Detail",
        "--snippet": "Snippet"
    },


    smoothness: {
        "--radiusMainCard": "Main Card",
        "--radiusSecondaryCard": "Secondary Card",
        "--radiusButtons": "Buttons",
        "--radiusStatus": "Status"
    },


    density: {
        "--padding": "Padding",
        "--Hgap": "Horizontal Gap",
        "--Vgap": "Vertical Gap"
    }

};


// =====================================================
// GET CSS VARIABLE
// =====================================================

function getToken(variable) {

    return getComputedStyle(playground)
        .getPropertyValue(variable)
        .trim();

}


// =====================================================
// GET ACTIVE PLAYGROUND PRESET
// =====================================================

function getActiveClass(prefix) {

    const classes = [...playground.classList];

    return classes.find(className =>
        className.startsWith(prefix)
    ) || "Custom";

}


// =====================================================
// EXPORT
// =====================================================

exportButton.addEventListener("click", () => {

    // ---------------------------------------------
    // Current presets
    // ---------------------------------------------

    const colorTheme =
        getActiveClass("PLColor");

    const typographyScale =
        getActiveClass("fontSize");

    const smoothnessScale =
        getActiveClass("PLSmoothness");

    const densityScale =
        getActiveClass("PLDensity");


    // ---------------------------------------------
    // COLORS
    // ---------------------------------------------

    let colorsMarkdown = "";

    Object.entries(designSystem.colors).forEach(
        ([variable, data]) => {

            const value = getToken(variable);

            colorsMarkdown +=
                `| ${data.name} | \`${value}\` | ${data.usage} |
`;
        }
    );


    // ---------------------------------------------
    // TYPOGRAPHY
    // ---------------------------------------------

    let typographyMarkdown = "";

    Object.entries(designSystem.typography).forEach(
        ([variable, name]) => {

            const value = getToken(variable);

            typographyMarkdown +=
                `| ${name} | \`${value}\` |
`;
        }
    );


    // ---------------------------------------------
    // SMOOTHNESS
    // ---------------------------------------------

    let smoothnessMarkdown = "";

    Object.entries(designSystem.smoothness).forEach(
        ([variable, name]) => {

            const value = getToken(variable);

            smoothnessMarkdown +=
                `| ${name} | \`${value}\` |
`;
        }
    );


    // ---------------------------------------------
    // DENSITY
    // ---------------------------------------------

    let densityMarkdown = "";

    Object.entries(designSystem.density).forEach(
        ([variable, name]) => {

            const value = getToken(variable);

            densityMarkdown +=
                `| ${name} | \`${value}\` |
`;
        }
    );


    // ---------------------------------------------
    // CSS VARIABLES
    // ---------------------------------------------

    const allTokens = [
        ...Object.keys(designSystem.colors),
        ...Object.keys(designSystem.typography),
        ...Object.keys(designSystem.smoothness),
        ...Object.keys(designSystem.density)
    ];

    let cssVariables = "";

    allTokens.forEach(variable => {

        cssVariables +=
            `    ${variable}: ${getToken(variable)};
`;

    });


    // ---------------------------------------------
    // MARKDOWN
    // ---------------------------------------------

    const markdown =
        `# Design System

> Generated from the Design System Playground.

---

# Overview

This document defines the visual language and design tokens
for the interface.

The system is built around semantic colors, scalable typography,
consistent spacing, configurable component smoothness and
controlled layout density.

---

# Design Principles

- Use semantic design tokens instead of raw values.
- Maintain a clear visual hierarchy.
- Keep spacing consistent across components.
- Use color intentionally to communicate hierarchy and actions.
- Maintain consistent component geometry.
- Prefer reusable tokens over one-off values.

---

# Current Configuration

| Setting | Value |
|---|---|
| Color Theme | ${colorTheme} |
| Typography Scale | ${typographyScale} |
| Smoothness | ${smoothnessScale} |
| Density | ${densityScale} |

---

# Colors

| Token | Value | Usage |
|---|---|---|
${colorsMarkdown}

### Color Usage

Use semantic color tokens instead of hard-coded color values.

Primary actions should use the primary color.

Secondary interactions and supporting emphasis should use
the secondary color.

Text colors should follow the established hierarchy between
headings, subheadings and body content.

---

# Typography

| Token | Size |
|---|---:|
${typographyMarkdown}

### Typography Guidelines

Use the defined typography tokens rather than introducing
arbitrary font sizes.

Maintain hierarchy through the established scale.

---

# Smoothness

| Token | Radius |
|---|---:|
${smoothnessMarkdown}

### Smoothness Guidelines

Use the radius tokens consistently across components.

Cards should use the appropriate card radius.

Buttons and interactive controls should use the button radius.

Status indicators should use the status radius.

---

# Density

| Token | Value |
|---|---:|
${densityMarkdown}

### Density Guidelines

Use the density tokens for component padding and layout gaps.

Avoid arbitrary spacing values unless a component requires
a deliberate exception.

---

# Component Guidelines

## Cards

Cards should use:

- Background: \`--PLprimaryCard\`
- Border: \`--PLborder\`
- Border radius: \`--radiusMainCard\`
- Padding: \`--padding\`

## Buttons

Primary buttons should use:

- Background: \`--PLprimaryColor\`
- Border radius: \`--radiusButtons\`
- Padding: \`--padding\`

Secondary buttons should use:

- Background: \`--PLsecondaryBackground\`
- Border: \`--PLborder\`
- Border radius: \`--radiusButtons\`

## Typography

Headings should use:

- \`--primaryHeading\`
- \`--secondaryHeading\`

Supporting text should use:

- \`--detail\`
- \`--snippet\`

---

# CSS Variables

The following variables represent the current configuration
of the design system.

\`\`\`css
:root {

${cssVariables}
}
\`\`\`

---

# Implementation

Reference the semantic variables directly in components.

Example:

\`\`\`css
.card {

    background: var(--PLprimaryCard);

    border: 1px solid var(--PLborder);

    border-radius: var(--radiusMainCard);

    padding: var(--padding);

}

.button {

    background: var(--PLprimaryColor);

    border-radius: var(--radiusButtons);

    padding: var(--padding);

}
\`\`\`

Avoid replacing these variables with hard-coded values.

---

# Token Philosophy

The design system separates visual decisions from
component implementation.

Components should consume semantic tokens rather than
owning independent visual values.

This allows the visual language to be changed globally
without modifying individual components.

---

*Generated automatically by Design System Playground.*
`;


    // =================================================
    // DOWNLOAD FILE
    // =================================================

    const blob = new Blob(
        [markdown],
        { type: "text/markdown;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "design.md";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);

});