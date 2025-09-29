import * as c from "../../const.js"

class CheeseButton extends HTMLElement {

    cssID = null
    text = null

    onClick = null // callback fn

    constructor(ID, Text, onClick) {
        super();
        this.cssID = ID
        this.text = Text
        this.onClick = onClick
    }

    connectedCallback() {
        this.build();
    }

    build() {
        let button = document.createElement("button")
        button.classList.add(c.BUTTON_CLASS)
        button.id = this.cssID
        button.textContent = this.text

        button.addEventListener('click', () => {
            this.onClick()
        })

        this.append(button)
    }
}

customElements.define("button-element", CheeseButton)

export { CheeseButton }