import { describe, it, expect, beforeAll, afterAll } from "bun:test";
import { Elysia } from "elysia";
import { db } from "../src/db";
import { auth } from "../src/auth";
import { studentOfficeService } from "../src/services/student-office";

// Mock Database and Auth setup
const mockDb = db();
const mockAuth = auth();
// Create an instance of the service
const app = new Elysia().use(mockDb).use(mockAuth).use(studentOfficeService());

describe("studentOfficeService Tests", () => {
  let server: any;

  beforeAll(() => {
    server = app.listen(3000);
  });

  afterAll(() => {
    server.close();
  });

  it("should return 401 Unauthorized if user is not authenticated", async () => {
    const response = await fetch("http://localhost:3000/student-offices", {
      method: "GET",
    });

    expect(response.status).toBe(401);
  });

  it("should validate the request body for POST /student-offices", async () => {
    const invalidBody = {
      schoolName: "AB",
    };

    const response = await fetch("http://localhost:3000/student-offices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(invalidBody),
    });

    expect(response.status).toBe(400);
  });

  it("should create a new student office on POST /student-offices", async () => {
    const validBody = {
      schoolName: "Valid School Name",
      description: "A valid description",
      profilePictureUrl: "http://example.com/profile.jpg",
      coverPictureUrl: "http://example.com/cover.jpg",
      domain: "example.com",
    };

    const response = await fetch("http://localhost:3000/student-offices", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer valid-token",
      },
      body: JSON.stringify(validBody),
    });

    expect(response.status).toBe(201);

    const responseBody = await response.json();
    expect(responseBody.schoolName).toBe(validBody.schoolName);
  });

  it("should retrieve student office details on GET /student-offices", async () => {
    const response = await fetch("http://localhost:3000/student-offices", {
      method: "GET",
      headers: {
        Authorization: "Bearer valid-token",
      },
    });

    expect(response.status).toBe(200);

    const responseBody = await response.json();
    expect(Array.isArray(responseBody)).toBe(true);
  });

  it("should update a student office on PUT /student-offices", async () => {
    const updateBody = {
      schoolName: "Updated School Name",
      description: "An updated description",
      profilePictureUrl: "http://example.com/updated-profile.jpg",
      coverPictureUrl: "http://example.com/updated-cover.jpg",
      domain: "updated-example.com",
    };

    const response = await fetch("http://localhost:3000/student-offices", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer valid-token",
      },
      body: JSON.stringify(updateBody),
    });

    expect(response.status).toBe(200);

    const responseBody = await response.json();
    expect(responseBody.schoolName).toBe(updateBody.schoolName);
  });
});
