const fs = require('fs');
const path = require('path');
const BookController = require("../controller/bookController");

function sendFile(res, filepath, contentType = 'text/html', status = 200) {
  fs.readFile(filepath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Internal Server Error');
      return;
    }
    res.writeHead(status, { 'Content-Type': contentType });
    res.end(data);
  });
}

exports.onRequests = async (req, res) => {
    const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const urlPath = reqUrl.pathname;

    if (req.method === 'GET' && urlPath === '/books') {
        return BookController.getAllBooks(req, res);
    }

    if (req.method === 'POST' && urlPath === '/books') {
        return BookController.createBook(req, res);
    }

    const borrowMatch = urlPath.match(/^\/books\/([^/]+)\/borrow$/);
    if (req.method === 'POST' && borrowMatch) {
        return BookController.borrowBook(req, res, decodeURIComponent(borrowMatch[1]));
    }

    const returnMatch = urlPath.match(/^\/books\/([^/]+)\/return$/);
    if (req.method === 'POST' && returnMatch) {
        return BookController.returnBook(req, res, decodeURIComponent(returnMatch[1]));
    }

    const bookIdMatch = urlPath.match(/^\/books\/([^/]+)$/);
    if (req.method === 'GET' && bookIdMatch) {
        return BookController.getBookById(req, res, decodeURIComponent(bookIdMatch[1]));
    }

    let viewPath = urlPath;

    if (viewPath === '/' || viewPath === '') {
        viewPath = '/home.html';
    } else if (viewPath === '/searchBook') {
        viewPath = '/searchBook.html';
    } else if (viewPath === '/browBook') {
        viewPath = '/browBook.html';
    }

    const filePath = path.join(__dirname, '..', 'view', viewPath);

    fs.stat(filePath, (err, stats) => {
        if (!err && stats.isFile()) {
            const ext = path.extname(filePath).toLowerCase();
            const mime = ext === '.html' ? 'text/html' : ext === '.css' ? 'text/css' : ext === '.js' ? 'application/javascript' : 'text/plain';
            sendFile(res, filePath, mime);
        } else {
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('Not Found');
        }
    });
};
