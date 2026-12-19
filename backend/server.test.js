const request = require("supertest");
const app = require("./server");

describe("API Tests", () => {
  test("Health API should return OK", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("OK");
  });

  test("Users API should return users", async () => {
    const response = await request(app).get("/api/users");

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveLength(2);
  });
});