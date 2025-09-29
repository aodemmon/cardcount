import { CheeseButton } from "./elements/buttonElement.js"


class Cheese extends HTMLElement {
    numDecks = 8
    runningCount = 0
    trueCount = 0

    addElement = null
    subtractElement = null
    resetElement = null

    runningCountElement = null
    trueCountElement = null

    constructor() {
        super()
    }

    connectedCallback() {
        this.build()
    }

    build() {
        let addElement = new CheeseButton("add", "(+)", () => {
            this.add()
        })
        this.appendChild(addElement)

        let subtractElement = new CheeseButton("subtract", "(-)", () => {
            this.subtract()
        })
        this.appendChild(subtractElement)

        // TODO: add running count text
        let runningCountElement = document.createElement('div')
        runningCountElement.classList.add("running")
        this.runningCountElement = runningCountElement

        let trueCountElement = document.createElement('div')
        trueCountElement.classList.add("true")
        this.trueCountElement = trueCountElement

        this.updateCounts()
        this.appendChild(this.runningCountElement)
        this.appendChild(this.trueCountElement)
        
        let resetElement = new CheeseButton("reset", "RESET", () => {
            this.reset()
        })
        this.appendChild(resetElement)
    }

    add() {
        this.runningCount++
        this.updateCounts()

        console.log("added!")
        console.log(this.runningCount)
    }

    subtract() {
        this.runningCount--
        this.updateCounts()

        console.log("subtracted!")
        console.log(this.runningCount)
    }

    reset() {
        this.runningCount = 0
        this.updateCounts()

        console.log("reset!")
        console.log(this.runningCount)
    }

    updateCounts() {
        this.runningCountElement.textContent = "Running Count: " + this.runningCount
        this.trueCountElement.textContent = "True Count: " + (this.runningCount / this.numDecks)
    }

}

customElements.define("cheese-element", Cheese)

{
    // Build page
    let cheese = new Cheese()
    document.body.appendChild(cheese)

    document.addEventListener("keydown", (event) => {
        if (event.key == "ArrowUp") {
            cheese.add()
        }
        if (event.key == "ArrowDown") {
            cheese.subtract()
        }
        if (event.key === "R" || event.key === "r") {
            cheese.reset()
        }
    })
}
