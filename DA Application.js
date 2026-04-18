// Imports Libraries we need
import { JSDOM } from "jsdom";

async function decodeMessage(URL) {
    // Gets the data
    try {
        // Gets the contents of the Google Doc
        const response = await fetch(URL);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        // Parses the contents of the Google Doc
        const html = await response.text();
        const dom = new JSDOM(html);
        const document = dom.window.document;
        // Finds the data table
        const tbody = document.querySelectorAll("div.doc-content table tbody")[0];

        /** Creates an array that mimics the values from the table */
        var table = new Array();
        // Goes through the table rows
        tbody.querySelectorAll("tr").forEach((element, index) => {
            if (index != 0) {
                // Gets the x, y and char values
                var x = element.querySelectorAll("td p")[0].textContent;
                var c = element.querySelectorAll("td p")[1].textContent;
                var y = element.querySelectorAll("td p")[2].textContent;

                // Inputs them into the table
                table.push(new Array(x, c, y));
            }
        });

        /** Creates a grid from the table */
        var grid = new Array();
        // Goes through the rows of the table and sorts them
        table.sort( (a, b) => a[0] - b[0] );
        table.sort( (a, b) => a[2] - b[2] );
        // Creates an out grid with the contents of the table
        var lastX, lastY = 0;
        table.forEach((row, index) => {
            // Gets the values
            var [x, c, y] = [ row[0], row[1], row[2] ];

            // Creates the grid row
            if (y == lastY && index !== 0) {
                grid[y] += c.padStart(x - lastX, " ");
                lastX = x;
            } else {
                grid.push(c);
                lastX = 0; lastY = y;
            }
        });
        // Returns the grid
        grid = grid.reverse();

        /** Prints the grid */
        grid.forEach(row => { console.log(row) });
    } catch (error) {
        console.error(error.message);
    }
}

// Calls the function
decodeMessage("https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub");
