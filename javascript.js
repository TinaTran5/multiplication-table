function getRowsDesired() {
    // console.log(Number(document.querySelector('.rows input').value))
    return Number(document.getElementById('rows').value)
}


function getColumnsDesired() {
    return Number(document.getElementById('cols').value)
}

function createWithHtmlTable(rows, cols) {
    let string
    if (rows && cols) { // if rows/columns are provided
        string = "<div class='table'>\n"

        for (let row = 1; row <= rows; row++) {
            string += "<div class='t-row'>\n" // start row

            for (let col = 1; col <= cols; col++) {
                string += "<div class='t-data'>" // start cell
                string += row * col // content
                string += "</div>\n" // end cell
            }
            string += "</div>\n" // end row
        }
        string += "</div>\n" // end table

    } else {
        string = 'Provide some inputs'
    }

    document.getElementById('output').innerHTML = string;
}
