const request = require("supertest");
const app = require("./index");

// ✅ Test all Todo endpoints
describe("Test todo methods", () => {
  it("Returns all todos", async () => {
    const response = await request(app).get("/todo").expect(200);
    expect(response.body.length).toBe(3);
  });

  it("Returns a todo with id:2", async () => {
    const response = await request(app).get("/todo/2").expect(200);
    expect(response.body.name).toBe("Get pizza for dinner");
  });
});

// ✅ Test the external API endpoint (Chuck Norris jokes)
describe("Test responses from querying an external API", () => {
  it("Should retrieve a random Chuck Norris joke", async () => {
    const jokeResp = await request(app).get("/joke").expect(200);
    // after the route change below, response will already be JSON:
    expect(jokeResp.body.value).toBeTruthy();
  });

  it("No 2 Chuck Norris jokes will be the same", async () => {
    const j1 = await request(app).get("/joke").expect(200);
    const j2 = await request(app).get("/joke").expect(200);
    expect(j1.body.value === j2.body.value).toBeFalsy();
  });
});
