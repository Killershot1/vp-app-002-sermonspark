const fs = require("node:fs");
const path = require("node:path");

const indexPath = path.join(__dirname, "..", "dist", "index.html");
const monetagSnippet = `    <!-- Monetag Ad Script -->
    <script>
      (function(d,z,s){
        s.src='https://'+d+'/401/'+z;
        try{(document.body||document.documentElement).appendChild(s)}catch(e){}
      })('3nbf4.com', 11028838, document.createElement('script'));
    </script>`;

if (!fs.existsSync(indexPath)) {
  throw new Error(`Missing exported index.html at ${indexPath}`);
}

const html = fs.readFileSync(indexPath, "utf8");
if (html.includes("3nbf4.com") && html.includes("11028838")) {
  process.exit(0);
}

fs.writeFileSync(indexPath, html.replace("</body>", `${monetagSnippet}\n  </body>`));

