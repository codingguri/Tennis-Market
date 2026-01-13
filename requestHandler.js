const fs = require("fs");
const main_view = fs.readFileSync("./main.html");

const mariadb = require("./database/connect/mariadb");

function main(response) {
    console.log("main");
    mariadb.query("SELECT * FROM product", function (err, rows) {
        if (err) {
            console.error("Main Page DB Error:", err);
        }
        console.log(rows);
    });

    response.writeHead(200, { "Content-Type": "text/html" });
    response.write(main_view);
    response.end();
}

function style(response) {
    fs.readFile("./style.css", function (err, data) {
        if (err) {
            response.writeHead(404);
            response.end();
            return;
        }
        response.writeHead(200, { "Content-Type": "text/css" });
        response.write(data);
        response.end();
    });
}

function redRacket(response) {
    fs.readFile("./img/redRacket.png", function (err, data) {
        response.writeHead(200, { "Content-Type": "image/png" });
        response.write(data);
        response.end();
    });
}

function blueRacket(response) {
    fs.readFile("./img/blueRacket.png", function (err, data) {
        response.writeHead(200, { "Content-Type": "image/png" });
        response.write(data);
        response.end();
    });
}

function blackRacket(response) {
    fs.readFile("./img/blackRacket.png", function (err, data) {
        response.writeHead(200, { "Content-Type": "image/png" });
        response.write(data);
        response.end();
    });
}

function order(response, productId) {
    response.writeHead(200, { "Content-Type": "text/html" });

    mariadb.query(
        "INSERT INTO orderlist VALUES (" +
            productId +
            ", '" +
            new Date().toLocaleDateString() +
            "');",
        function (err, rows) {
            if (err) {
                console.error("Order Insert Error:", err); // 여기서 에러 내용을 꼭 확인해야 함
                response.write(
                    "<h1>Error: Order failed. Check server console.</h1>"
                );
                response.end();
            } else {
                console.log(rows);
                response.write(
                    "Thank you for your order! <br> <a href='/orderlist'>Check Order List</a>"
                );
                response.end();
            }
        }
    );
}

function orderlist(response) {
    console.log("orderlist");

    mariadb.query("SELECT * FROM orderlist", function (err, rows) {
        if (err) {
            // [중요] 에러 발생 시 여기서 멈추고 로그를 출력합니다.
            console.error("Orderlist Select Error:", err);
            response.writeHead(500, { "Content-Type": "text/html" });
            response.write(
                "<h1>Database Error</h1><p>Check your server console.</p>"
            );
            response.end();
            return;
        }

        response.writeHead(200, { "Content-Type": "text/html" });

        fs.readFile("./orderlist.html", function (err, data) {
            if (err) {
                console.error("File Read Error:", err);
                return;
            }
            response.write(data);

            // rows가 있을 때만 실행
            if (rows) {
                rows.forEach((element) => {
                    response.write(
                        "<tr>" +
                            "<td>" +
                            element.product_id +
                            "</td>" +
                            "<td>" +
                            element.order_date +
                            "</td>" +
                            "</tr>"
                    );
                });
            }

            response.write("</table></body></html>");
            response.end();
        });
    });
}

let handle = {};
handle["/"] = main;
handle["/order"] = order;
handle["/orderlist"] = orderlist;
handle["/style.css"] = style;

/* image directory */
handle["/img/redRacket.png"] = redRacket;
handle["/img/blueRacket.png"] = blueRacket;
handle["/img/blackRacket.png"] = blackRacket;

exports.handle = handle;
