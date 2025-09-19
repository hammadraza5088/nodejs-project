const http = require('http')
const server = http.createServer((req,res) =>{
console.log(req.url,req.method,req.headers);
    if (req.url === '/')
        {
    
    res.setHeader('content-type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete your job</title></head>');
    res.write('<body>h1Like/share/sbcribe</body>');
    res.write('</html>')
    return res.end();
        }

        else if (req.url ==='/products') {
    res.setHeader('content-type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete your job</title></head>');
    res.write('<body>Check out our products</body>');
    res.write('</html>')
    return res.end();
        }
        
     res.setHeader('content-type', 'text/html');
    res.write('<html>');
    res.write('<head><title>Complete your job</title></head>');
    res.write('<body>Check out our peoducts</body>');
    res.write('</html>')
     res.end();


        
});
const PORT = 3003;
server.listen(PORT,()=>{
   console.log(`Server running on address http:localhost:${PORT}`);
});