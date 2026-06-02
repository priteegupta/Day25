const request = require("supertest");

const app = require("../server");

describe("User API", () => {
  it("should return users", async () => {
    const res = await request(app).get("/api/users");

    if (res.statusCode !== 200) {
      throw new Error("Test Failed");
      
    }
  });
});
