class Circle {
    constructor(radius) {
        this._radius = radius;
    }

    get radius() {
        return this._radius;
    }

    set radius(r) {
        this._radius = r;
    }

    getRadius() {
        return this._radius;
    }

    setRadius(r) {
        this._radius = r;
    }

    getDiameter() {
        return this._radius * 2;
    }

    getArea() {
        return Math.PI * this._radius ** 2;
    }

    getCircumference() {
        return 2 * Math.PI * this._radius;
    }
}

class HTMLElement {
    constructor(tag) {
        this.tag = tag;
        this.selfClosing = false;
        this.text = "";
        this.styles = [];
        this.attributes = [];
        this.classes = [];
        this.children = [];
    }

    setText(text) {
        this.text = text;
    }

    addStyle(prop, value) {
        this.styles.push({ prop, value });
    }

    removeStyle(prop) {
        this.styles = this.styles.filter(s => s.prop !== prop);
    }

    addAttribute(name, value) {
        this.attributes.push({ name, value });
    }

    removeAttribute(name) {
        this.attributes = this.attributes.filter(a => a.name !== name);
    }

    addClass(className) {
        this.classes.push(className);
    }

    removeClass(className) {
        this.classes = this.classes.filter(c => c !== className);
    }

    addChild(element) {
        this.children.push(element);
    }

    addChildToStart(element) {
        this.children.unshift(element);
    }

    getHTML() {
        let styleStr = this.styles.map(s => `${s.prop}: ${s.value};`).join(" ");
        let attrStr = this.attributes.map(a => `${a.name}="${a.value}"`).join(" ");
        let classStr = this.classes.join(" ");

        let openTag = `<${this.tag}`;

        if (classStr) openTag += ` class="${classStr}"`;
        if (styleStr) openTag += ` style="${styleStr}"`;
        if (attrStr) openTag += ` ${attrStr}`;

        openTag += ">";

        let content = this.text;

        this.children.forEach(child => {
            content += child.getHTML();
        });

        return `${openTag}${content}</${this.tag}>`;
    }
}

class CssClass {
    constructor(name) {
        this.name = name;
        this.styles = [];
    }

    addStyle(prop, value) {
        this.styles.push({ prop, value });
    }

    removeStyle(prop) {
        this.styles = this.styles.filter(s => s.prop !== prop);
    }

    getCSS() {
        let body = this.styles.map(s => `    ${s.prop}: ${s.value};`).join("\n");
        return `.${this.name} {\n${body}\n}\n`;
    }
}

class HtmlBlock {
    constructor(rootElement) {
        this.rootElement = rootElement;
        this.cssClasses = [];
    }

    addCssClass(cssClass) {
        this.cssClasses.push(cssClass);
    }

    getCode() {
        let cssCode = "<style>\n";
        this.cssClasses.forEach(c => cssCode += c.getCSS());
        cssCode += "</style>\n";

        return cssCode + this.rootElement.getHTML();
    }
}

let wrap = new CssClass("wrap");
wrap.addStyle("display", "flex");

let block = new CssClass("block");
block.addStyle("width", "300px");
block.addStyle("margin", "10px");

let imgClass = new CssClass("img");
imgClass.addStyle("width", "100%");

let textClass = new CssClass("text");
textClass.addStyle("text-align", "justify");

let wrapper = new HTMLElement("div");
wrapper.addClass("wrap");

function createBlock() {
    let blockDiv = new HTMLElement("div");
    blockDiv.addClass("block");

    let h3 = new HTMLElement("h3");
    h3.setText("What is Lorem Ipsum?");

    let img = new HTMLElement("img");
    img.addClass("img");
    img.addAttribute("src", "lipsum.jpg");
    img.addAttribute("alt", "Lorem Ipsum");

    let text = new HTMLElement("p");
    text.addClass("text");
    text.setText(
        `"Lorem Ipsum is simply dummy text of the printing and typesetting industry. 
        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s..." `
    );

    let link = new HTMLElement("a");
    link.setText("More...");
    link.addAttribute("href", "https://www.lipsum.com/");
    link.addAttribute("target", "_blank");

    text.addChild(link);
    blockDiv.addChild(h3);
    blockDiv.addChild(img);
    blockDiv.addChild(text);

    return blockDiv;
}

wrapper.addChild(createBlock());
wrapper.addChild(createBlock());

let blockFinal = new HtmlBlock(wrapper);
blockFinal.addCssClass(wrap);
blockFinal.addCssClass(block);
blockFinal.addCssClass(imgClass);
blockFinal.addCssClass(textClass);


document.write(blockFinal.getCode());
