const request = require("supertest");
const app = require("../app.js");

describe("Health API", () => {
  test("GET /health should return 200", async () => {
    const response = await request(app).get("/health");

    expect(response.statusCode).toBe(200);
  });
});

describe("User API", () => {
  test("POST /users", async () => {
    const response = await request(app).post("/users").send({
      name: "Mahesh",
    });

    expect(response.statusCode).toBe(201);

    expect(response.body.name).toBe("Mahesh");
  });

  test("should return 400 when name missing", async () => {
    const response = await request(app).post("/users").send({});

    expect(response.statusCode).toBe(400);
  });

  test("query params", async () => {
    const response = await request(app).get("/search?name=Mahesh");

    expect(response.body.name).toBe("Mahesh");
  });

  test("url params", async () => {
    const response = await request(app).get("/users/1");

    expect(response.body.id).toBe("1");
  });
});

describe("User API Testing 2", () => {
  test("POST /users", async () => {
    const response = await request(app).post("/users").send({
      name: "Mahesh",
    });

    expect(response.statusCode).toBe(201);
  });

  test("GET /users", async () => {
    const response = await request(app).get("/users");

    expect(response.statusCode).toBe(200);
  });

  test("GET /users/:id", async () => {
    const response = await request(app).get("/users/1");

    expect(response.statusCode).toBe(200);
  });

  test("DELETE /users/:id", async () => {
    const response = await request(app).delete("/users/1");
    console.log(response.body);
    expect(response.body.message).toBe("deleted user");
  });
});
