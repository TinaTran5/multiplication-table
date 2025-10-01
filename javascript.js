function getRowsDesired() {
    // console.log(Number(document.querySelector('.rows input').value))
    return Number(document.getElementById('rows').value)
}

function getColumnsDesired() {
    return Number(document.getElementById('cols').value)
}

function getHighlightValue() {
    let highlightValue = document.getElementById('highlight').value

    if (highlightValue !== '') {
        return Number(highlightValue)
    }
}

function createWithHtmlTable(rows, cols, highlight) {
    let string
    if (rows && cols) { // if rows/columns are provided
        string = "<table>\n" // build table

        for (let row = 1; row <= rows; row++) {
            if (highlight && highlight === row) {
                string += "<tr class='highlight'>\n"
            } else {
                string += "<tr>\n" // start row
            }
            for (let col = 1; col <= cols; col++) {
                if (highlight && highlight === col) {
                    string += "<td class='highlight'>\n"
                } else {
                    string += "<td>" // start cell
                }

            string += row * col // content
            string += "</td>\n" // end cell
            }
            string += "</tr>\n" // end row
        }
        string += "</table>\n" // end table
    } else {
        string = 'Provide some inputs'
    }

    document.getElementById('output').innerHTML = string;
}
