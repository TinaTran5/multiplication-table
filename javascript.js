function createWithFlexTable(rows, cols, highlight) {
    let string
    if (rows && cols) { // if rows/columns are provided
        string = "<div class='table'>\n"

        for (let row = 1; row <= rows; row++) {
            string += "<div class='t-row'>\n" // start row

            if (highlight && highlight === row) {
                string += "<div class='row highlight'>\n"
            } else {
                string += "<div class='row'>\n"
            }

            for (let col = 1; col <= cols; col++) {
                if (highlight && highlight === col) {
                    string += "<div class='t-data highlight'>" // start cell
                } else {
                    string += "<div class='t-data'>\n" // end cell
                }
                    string += row * col;
                    string += "</div>\n"
            }
            string += "</div>\n" // end row
        }
        string += "</div>\n" // end table
    } else {
        string = 'Provide some inputs'
    }

    document.getElementById('output').innerHTML = string;
}

function getInputValueAsNumber(inputId) {
    const input = document.getElementById(inputId);
    if (input) {
        return Number(input.value)
    } else {
        console.log("Could not find: ", inputId);
        return 0;
    }
}