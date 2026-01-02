import React from "react";

const Home = ({ setPage }) => {
  return (
    <div className="form-container" style={{ textAlign: "center" }}>
      <h2>Welcome! Are you a new user or already have an account?</h2>
      <div className="home-buttons">
        <button onClick={() => setPage("signup")}>New User</button>
        <button onClick={() => setPage("login")}>Existing User</button>
      </div>
    </div>
  );
};

export default Home;


PS D:\web-project\backend> node index.js
node:internal/modules/cjs/loader:1424
  throw err;
  ^

Error: Cannot find module 'jsonwebtoken'
Require stack:
- D:\web-project\backend\index.js
    at Module._resolveFilename (node:internal/modules/cjs/loader:1421:15)
    at defaultResolveImpl (node:internal/modules/cjs/loader:1059:19)
    at resolveForCJSWithHooks (node:internal/modules/cjs/loader:1064:22)
    at Module._load (node:internal/modules/cjs/loader:1227:37)
    at TracingChannel.traceSync (node:diagnostics_channel:328:14)
    at wrapModuleLoad (node:internal/modules/cjs/loader:245:24)
    at Module.require (node:internal/modules/cjs/loader:1504:12)
    at require (node:internal/modules/helpers:152:16)
    at Object.<anonymous> (D:\web-project\backend\index.js:7:13)
    at Module._compile (node:internal/modules/cjs/loader:1761:14) {
  code: 'MODULE_NOT_FOUND',
  requireStack: [ 'D:\\web-project\\backend\\index.js' ]
}

Node.js v24.12.0
PS D:\web-project\backend> 