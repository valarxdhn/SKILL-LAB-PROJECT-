const assert = require("node:assert/strict");
const { test, before, after } = require("node:test");
const app = require("../server");

let server, origin;
before(async () => {
    await new Promise(resolve => { server = app.listen(0, "127.0.0.1", resolve); });
    origin = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { if (server) await new Promise(resolve => server.close(resolve)); });

test("health explicitly reports data disconnected", async () => {
    const res = await fetch(origin);
    assert.equal(res.status, 200);
    assert.equal((await res.json()).dataConnected, false);
});
for (const [method, path] of [
    ["GET", "/api/stations"], ["GET", "/api/stations/1"],
    ["POST", "/api/stations"], ["PUT", "/api/stations/1"], ["DELETE", "/api/stations/1"],
    ["GET", "/api/bookings"], ["GET", "/api/bookings/1"],
    ["POST", "/api/bookings"], ["PUT", "/api/bookings/1"], ["DELETE", "/api/bookings/1"],
]) {
    test(`${method} ${path} cannot access remote data`, async () => {
        const res = await fetch(origin + path, {method});
        assert.equal(res.status, 503);
        assert.equal((await res.json()).code, "DATA_SOURCE_DISCONNECTED");
    });
}
