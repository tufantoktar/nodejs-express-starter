import request from "supertest";
import app from "../src/app.js";

describe("TODO API", () => {
  it("creates and reads a todo", async () => {
    const create = await request(app).post("/api/todos").send({ title: "Test" }).expect(201);
    expect(create.body.title).toBe("Test");
    const id = create.body.id;

    const getOne = await request(app).get(`/api/todos/${id}`).expect(200);
    expect(getOne.body.id).toBe(id);
  });

  it("validates input", async () => {
    const bad = await request(app).post("/api/todos").send({}).expect(400);
    expect(bad.body.error).toBeTruthy();
  });

  it("lists and deletes", async () => {
    const create = await request(app).post("/api/todos").send({ title: "To delete" }).expect(201);
    const id = create.body.id;

    const list = await request(app).get("/api/todos").expect(200);
    expect(Array.isArray(list.body)).toBe(true);

    await request(app).delete(`/api/todos/${id}`).expect(204);
  });
});
