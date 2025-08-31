const fs = require('fs');
const http = require('http');
const url = require('url');

const PORT = 3000;

const myServer = http.createServer((req, res) => {
    if(req.url === '/favicon.ico') return res.end();
    const myUrl = url.parse(req.url,true);
    console.log(myUrl);
    let log = `${Date.now()} --${req.method}-- ${req.url}\n`;
    fs.appendFile('log.txt', log, (err) => {
        switch(myUrl.pathname){
            case '/':
                const userName = myUrl.query.username || "Guest";
                res.end(`Hello ${userName} From Home`);
                break;
            case '/search/':
                const query = myUrl.query.q || "No Query Found";
                res.end(`<h1>You are searching for this, ${query}</h1>`);
                break;
            case '/profile/':
                const userName1 = myUrl.query.username || "Guest";
                res.end(`Hello ${userName1} From Profile`);
                break;

            default:
                res.end("404 Not Found");
        }
    });

});
myServer.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})