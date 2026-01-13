let http = require("http");

function start(route, handle) {
    function onRequest(request, response) {
        const baseURL = `http://${request.headers.host}`;
        const myURL = new URL(request.url, baseURL);

        const pathname = myURL.pathname;

        const productId = myURL.searchParams.get("productId");

        if (pathname === "/favicon.ico") {
            response.writeHead(204);
            response.end();
            return;
        }

        route(pathname, handle, response, productId);
    }

    http.createServer(onRequest).listen(8888);
}

exports.start = start;
